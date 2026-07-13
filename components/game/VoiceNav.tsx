"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/store";
import { findLevelByVoice, levels } from "@/data/levels";
import { useNav } from "@/hooks/useNav";
import { profile } from "@/data";

interface SR {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult:
    | ((e: {
        resultIndex: number;
        results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>>;
      }) => void)
    | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onstart: (() => void) | null;
}

type SRConstructor = new () => SR;

function getSR(): SRConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SRConstructor;
    webkitSpeechRecognition?: SRConstructor;
  };
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) ?? null;
}

const NUMBER_WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
};

function smoothScroll(dy: number) {
  window.scrollBy({ top: dy, behavior: "smooth" });
}

export function VoiceNav() {
  const voiceOn = useAppStore((s) => s.voiceOn);
  const setVoiceOn = useAppStore((s) => s.setVoiceOn);
  const setVoiceLast = useAppStore((s) => s.setVoiceLast);
  const pushToast = useAppStore((s) => s.pushToast);
  const setHudOpen = useAppStore((s) => s.setHudOpen);
  const setGestureOn = useAppStore((s) => s.setGestureOn);
  const handPointer = useAppStore.getState;
  const { next, prev, goTo, goIndex } = useNav();
  const recRef = useRef<SR | null>(null);
  const restartRef = useRef(false);
  const lastFireRef = useRef<{ text: string; t: number }>({ text: "", t: 0 });

  useEffect(() => {
    if (!voiceOn) {
      restartRef.current = false;
      try {
        recRef.current?.abort();
      } catch {
        // ignore
      }
      recRef.current = null;
      return;
    }
    const SR = getSR();
    if (!SR) {
      setVoiceOn(false);
      setVoiceLast("voice not supported in this browser");
      pushToast("⚠", "voice unsupported");
      return;
    }
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";
    recRef.current = rec;
    restartRef.current = true;

    const fire = (icon: string, label: string, fn: () => void) => {
      const now = performance.now();
      if (
        lastFireRef.current.text === label &&
        now - lastFireRef.current.t < 1100
      )
        return;
      lastFireRef.current = { text: label, t: now };
      pushToast(icon, label);
      fn();
    };

    const handleText = (raw: string, isFinal: boolean) => {
      const text = raw.trim().toLowerCase();
      if (!text) return;
      setVoiceLast(text.slice(-50));
      const last = text.split(/[.!?]/).pop()?.trim() ?? text;
      const tokens = last.split(/\s+/);

      // Stop / mute
      if (/\b(stop listening|mute|silence|quiet)\b/.test(last)) {
        if (!isFinal) return;
        fire("🤫", "voice off", () => {
          restartRef.current = false;
          setVoiceOn(false);
        });
        return;
      }

      // Camera toggle
      if (/\b(camera (on|off)|hands? (on|off)|gesture (on|off))\b/.test(last)) {
        if (!isFinal) return;
        const turnOn = /\bon\b/.test(last);
        fire("📷", `camera ${turnOn ? "on" : "off"}`, () =>
          setGestureOn(turnOn),
        );
        return;
      }

      // HUD toggle
      if (/\b(show|open) (nav|menu|hud)\b/.test(last)) {
        if (!isFinal) return;
        fire("⌃", "hud open", () => setHudOpen(true));
        return;
      }
      if (/\b(hide|close) (nav|menu|hud)\b/.test(last)) {
        if (!isFinal) return;
        fire("⌃", "hud closed", () => setHudOpen(false));
        return;
      }

      // Click via voice (uses wherever the gesture pointer last was)
      if (/^(click|tap|select|press)\b/.test(last) || tokens[0] === "click") {
        if (!isFinal) return;
        const p = handPointer().handPointer;
        if (p.visible) {
          fire("👆", "click", () => {
            const el = document.elementFromPoint(p.x, p.y);
            if (!el) return;
            if (typeof (el as HTMLElement).click === "function") {
              (el as HTMLElement).click();
              return;
            }
            const opts = {
              bubbles: true,
              cancelable: true,
              view: window,
              clientX: p.x,
              clientY: p.y,
            };
            el.dispatchEvent(new MouseEvent("mousedown", opts));
            el.dispatchEvent(new MouseEvent("mouseup", opts));
            el.dispatchEvent(new MouseEvent("click", opts));
          });
          return;
        }
      }

      // Open contact (mailto) — explicit
      if (/\b(open contact|email me|send (an )?email|hire|mailto)\b/.test(last)) {
        if (!isFinal) return;
        fire("✉", "email", () => {
          window.location.href = `mailto:${profile.email}`;
        });
        return;
      }

      // Scroll continuous
      if (/\bscroll (down|up)\b/.test(last)) {
        const down = /\bdown\b/.test(last);
        fire("⇅", `scroll ${down ? "down" : "up"}`, () =>
          smoothScroll(down ? window.innerHeight * 0.85 : -window.innerHeight * 0.85),
        );
        return;
      }
      if (/\b(top|beginning)\b/.test(last) && !/\b(stop)\b/.test(last)) {
        if (!isFinal) return;
        fire("⤒", "top", () => window.scrollTo({ top: 0, behavior: "smooth" }));
        return;
      }
      if (/\b(bottom|end)\b/.test(last)) {
        if (!isFinal) return;
        fire("⤓", "bottom", () =>
          window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }),
        );
        return;
      }

      // Numbered jump: "level three", "go to 4", "page 2"
      const numberMatch = last.match(
        /\b(?:level|page|section|go to|number)\s*(\d+|one|two|three|four|five|first|second|third|fourth|fifth)\b/,
      );
      if (numberMatch) {
        const word = numberMatch[1];
        const n = /^\d+$/.test(word) ? parseInt(word, 10) : NUMBER_WORDS[word];
        if (n && n >= 1 && n <= levels.length) {
          fire("🎯", `level ${n}`, () => goIndex(n - 1));
          return;
        }
      }

      // Bare next/back
      if (/\b(next|forward|continue|go on|down)\b/.test(last) && !/\b(scroll)\b/.test(last)) {
        fire("→", "next", next);
        return;
      }
      if (/\b(back|previous|prev|return)\b/.test(last)) {
        fire("←", "back", prev);
        return;
      }

      // Named level jump
      const lvl = findLevelByVoice(last);
      if (lvl) {
        fire("🎯", lvl.title.toLowerCase(), () => goTo(lvl.id));
      }
    };

    rec.onstart = () => {
      setVoiceLast("listening…");
      pushToast("🎙", "voice on");
    };

    rec.onresult = (e) => {
      let interim = "";
      let final = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        // SpeechRecognitionResult.isFinal is on result, not on alternative; cast to access
        const isFinal = (e.results[i] as unknown as { isFinal?: boolean }).isFinal;
        if (isFinal) final += t;
        else interim += t;
      }
      if (final) handleText(final, true);
      else if (interim) handleText(interim, false);
    };

    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        restartRef.current = false;
        setVoiceOn(false);
        setVoiceLast("mic permission denied");
        pushToast("⚠", "mic blocked");
      } else if (e.error === "no-speech") {
        // ignore — auto-restart will pick it up
      } else {
        setVoiceLast(`error: ${e.error}`);
      }
    };

    rec.onend = () => {
      if (restartRef.current && recRef.current === rec) {
        try {
          rec.start();
        } catch {
          // ignore
        }
      }
    };

    try {
      rec.start();
    } catch {
      // ignore
    }

    return () => {
      restartRef.current = false;
      try {
        rec.abort();
      } catch {
        // ignore
      }
    };
  }, [
    voiceOn,
    setVoiceOn,
    setVoiceLast,
    pushToast,
    setHudOpen,
    setGestureOn,
    handPointer,
    next,
    prev,
    goTo,
    goIndex,
  ]);

  return null;
}
