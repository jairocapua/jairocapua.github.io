"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { FrogMascotState } from "@/components/ui/ai-agent-mascot";
import { CHAT_BUSY_EVENT, OPEN_CHAT_EVENT, chatEnabled, openChat } from "@/lib/chat-client";

// three.js is heavy: load the frog after the page, and only on wide screens.
const FrogMascot = dynamic(() => import("@/components/ui/ai-agent-mascot").then((m) => m.FrogMascot), {
  ssr: false,
});

/** The frog's square box, in px. */
const W = 120;
const EDGE = 24;
const SPEED = 70; // px per second
// Space kept from the dock, enough for it to magnify under the cursor (about
// 20px a side) without covering the frog.
const DOCK_GAP = 32;
// How often a stroll crosses to the other side of the dock.
const SWITCH_CHANCE = 0.15;
const HOP = 0.42; // seconds per hop while travelling
const POKE_LINES = ["Ribbit!", "Hi there!", "Ask me anything", "Croak!"];
// Until the chat has been opened, the frog offers it now and then.
const HINT_EVERY = 45_000;
const HINT_FOR = 5_000;
const CHAT_OPENED_KEY = "chat:opened";

/**
 * A desktop pet: the 3D frog mascot hops along the bottom of the viewport,
 * sometimes heads for the cursor, watches it while resting, and does a happy
 * hop when clicked. It keeps to one side of the dock and never goes behind
 * it; to change sides it hops off the screen and back in from the other
 * edge. With the chat on, a poke opens it, and the frog stops to think while
 * an answer streams.
 */
export function MascotPet() {
  const reduceMotion = useReducedMotion();
  const [wide, setWide] = useState(false);
  const [poke, setPoke] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const [hint, setHint] = useState(false);
  const x = useMotionValue(-W);
  const y = useMotionValue(0);
  const pointerX = useRef<number | null>(null);
  const pokeTimer = useRef<number>(undefined);
  // Let the chat pause the stroll loop from outside its effect.
  const paused = useRef(false);
  const walkRef = useRef<ReturnType<typeof animate>>(undefined);
  const hopRef = useRef<ReturnType<typeof animate>>(undefined);
  const restRef = useRef<() => void>(undefined);

  // Phones get the dock across the whole floor, so the pet stays home.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!wide) return;
    const onMove = (e: PointerEvent) => {
      pointerX.current = e.clientX;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [wide]);

  useEffect(() => {
    if (!wide) return;
    const floor = () => document.documentElement.clientWidth;
    // Which side of the dock the frog is on. He never hops behind it.
    let right = true;

    // The range x can take on the frog's side, between the screen edge and the dock.
    const lane = () => {
      const dock = document.querySelector("[data-dock]")?.firstElementChild?.getBoundingClientRect();
      const min = right && dock ? dock.right + DOCK_GAP : EDGE;
      const max = !right && dock ? dock.left - DOCK_GAP - W : floor() - W - EDGE;
      return [min, max] as const;
    };
    const clamp = (v: number) => {
      const [min, max] = lane();
      return Math.min(Math.max(v, min), max);
    };

    if (reduceMotion) {
      x.set(clamp(floor()));
      return;
    }

    let timer: number | undefined;
    let walk: ReturnType<typeof animate> | undefined;

    const pickTarget = () => {
      const [min, max] = lane();
      for (let i = 0; i < 6; i++) {
        const chase = pointerX.current !== null && Math.random() < 0.35;
        const tx = clamp(chase ? pointerX.current! - W / 2 : min + Math.random() * (max - min));
        if (Math.abs(tx - x.get()) > 80) return tx;
      }
      return null;
    };

    const land = () => {
      hopRef.current?.stop();
      hopRef.current = animate(y, 0, { duration: 0.12 });
    };

    const rest = () => {
      land();
      window.clearTimeout(timer);
      timer = window.setTimeout(stroll, 1500 + Math.random() * 4000);
    };
    restRef.current = rest;

    // Travel in a string of little hops.
    const walkTo = (tx: number, then: () => void) => {
      const from = x.get();
      hopRef.current?.stop();
      hopRef.current = animate(y, [0, -12, 0], {
        duration: HOP,
        ease: ["easeOut", "easeIn"],
        repeat: Infinity,
        repeatDelay: 0.08,
      });
      walk = walkRef.current = animate(x, tx, {
        duration: Math.abs(tx - from) / SPEED,
        ease: "linear",
        onComplete: then,
      });
    };

    // Off one screen edge and back in from the other, landing on the far side of the dock.
    const switchSides = () =>
      walkTo(right ? floor() : -W, () => {
        right = !right;
        x.set(right ? floor() : -W);
        const [min, max] = lane();
        walkTo(min + Math.random() * (max - min), rest);
      });

    const stroll = () => {
      if (paused.current) return rest();
      if (Math.random() < SWITCH_CHANCE) return switchSides();
      const tx = pickTarget();
      if (tx === null) return rest();
      walkTo(tx, rest);
    };

    const onResize = () => {
      walk?.stop();
      window.clearTimeout(timer);
      x.set(clamp(x.get()));
      rest();
    };

    // Hop in from the right edge.
    x.set(floor());
    timer = window.setTimeout(stroll, 800);
    window.addEventListener("resize", onResize);
    return () => {
      walk?.stop();
      hopRef.current?.stop();
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [wide, reduceMotion, x, y]);

  useEffect(() => () => window.clearTimeout(pokeTimer.current), []);

  // Sit still and think while the chat streams an answer.
  useEffect(() => {
    if (!chatEnabled) return;
    const onBusy = (e: Event) => {
      const busy = (e as CustomEvent<boolean>).detail;
      paused.current = busy;
      setThinking(busy);
      if (busy) {
        walkRef.current?.stop();
        restRef.current?.();
      }
    };
    window.addEventListener(CHAT_BUSY_EVENT, onBusy);
    return () => window.removeEventListener(CHAT_BUSY_EVENT, onBusy);
  }, []);

  useEffect(() => {
    if (!chatEnabled || !wide) return;
    try {
      if (sessionStorage.getItem(CHAT_OPENED_KEY) === "1") return;
    } catch {}

    let hide: number | undefined;
    const every = window.setInterval(() => {
      setHint(true);
      hide = window.setTimeout(() => setHint(false), HINT_FOR);
    }, HINT_EVERY);
    const stop = () => {
      window.clearInterval(every);
      window.clearTimeout(hide);
    };
    const onOpen = () => {
      try {
        sessionStorage.setItem(CHAT_OPENED_KEY, "1");
      } catch {}
      stop();
      setHint(false);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => {
      stop();
      window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
    };
  }, [wide]);

  const onPoke = () => {
    setPoke(POKE_LINES[Math.floor(Math.random() * POKE_LINES.length)]);
    window.clearTimeout(pokeTimer.current);
    pokeTimer.current = window.setTimeout(() => setPoke(null), 2200);
    if (chatEnabled) openChat();
  };

  if (!wide) return null;

  // The frog's own "done" is a happy hop with a swarm of flies.
  const state: FrogMascotState = thinking ? "thinking" : poke ? "done" : "idle";

  return (
    <motion.div className="pointer-events-none fixed bottom-0 left-0 z-20" style={{ x, width: W }}>
      <motion.button
        type="button"
        aria-label={chatEnabled ? "Open the chat" : "Poke the frog"}
        className="pointer-events-auto block cursor-pointer"
        style={{ y }}
        onClick={onPoke}
      >
        <FrogMascot
          state={state}
          size={W}
          followPointer
          statusLabels={{
            idle: hint ? "Ask me about Jairo!" : null,
            done: poke,
          }}
        />
      </motion.button>
    </motion.div>
  );
}
