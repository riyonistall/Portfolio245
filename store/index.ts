"use client";

import { create } from "zustand";
import { combine } from "zustand/middleware";
import { levels } from "@/data/levels";

type SectionId = string;

interface UISlice {
  navOpen: boolean;
  performanceMode: boolean;
  themeOverride: "auto" | "light" | "dark";
  setNavOpen: (open: boolean) => void;
  setPerformanceMode: (on: boolean) => void;
  setThemeOverride: (t: "auto" | "light" | "dark") => void;
}

interface SceneSlice {
  activeScene: SectionId | null;
  hoveredProject: string | null;
  cursor: { x: number; y: number };
  setActiveScene: (id: SectionId | null) => void;
  setHoveredProject: (slug: string | null) => void;
  setCursor: (x: number, y: number) => void;
}

interface ScrollSlice {
  progress: number;
  sectionProgress: Record<SectionId, number>;
  setProgress: (p: number) => void;
  setSectionProgress: (id: SectionId, p: number) => void;
}

interface HandPointerState {
  visible: boolean;
  x: number;
  y: number;
  pinching: boolean;
}

export interface ToastMsg {
  id: number;
  icon: string;
  text: string;
}

interface GameSlice {
  currentIndex: number;
  gameMode: boolean;
  voiceOn: boolean;
  voiceLast: string;
  gestureOn: boolean;
  gestureLast: string;
  hudOpen: boolean;
  handPointer: HandPointerState;
  toasts: ToastMsg[];
  setCurrentIndex: (i: number) => void;
  setGameMode: (on: boolean) => void;
  setVoiceOn: (on: boolean) => void;
  setVoiceLast: (s: string) => void;
  setGestureOn: (on: boolean) => void;
  setGestureLast: (s: string) => void;
  setHudOpen: (on: boolean) => void;
  setHandPointer: (p: HandPointerState) => void;
  pushToast: (icon: string, text: string) => void;
  removeToast: (id: number) => void;
}

export type AppState = UISlice & SceneSlice & ScrollSlice & GameSlice;

type ThemeOverride = "auto" | "light" | "dark";

export const useAppStore = create(
  combine(
    {
      navOpen: false,
      performanceMode: false,
      themeOverride: "auto" as ThemeOverride,
      activeScene: null as SectionId | null,
      hoveredProject: null as string | null,
      cursor: { x: 0, y: 0 },
      progress: 0,
      sectionProgress: {} as Record<SectionId, number>,
      currentIndex: 0,
      gameMode: false,
      voiceOn: false,
      voiceLast: "",
      gestureOn: false,
      gestureLast: "",
      hudOpen: true,
      handPointer: { visible: false, x: 0, y: 0, pinching: false } as HandPointerState,
      toasts: [] as ToastMsg[],
    },
    (set) => ({
      setNavOpen: (open: boolean) => set({ navOpen: open }),
      setPerformanceMode: (on: boolean) => set({ performanceMode: on }),
      setThemeOverride: (t: ThemeOverride) => set({ themeOverride: t }),
      setActiveScene: (id: SectionId | null) => set({ activeScene: id }),
      setHoveredProject: (slug: string | null) =>
        set({ hoveredProject: slug }),
      setCursor: (x: number, y: number) => set({ cursor: { x, y } }),
      setProgress: (p: number) => set({ progress: p }),
      setSectionProgress: (id: SectionId, p: number) =>
        set((state) => ({
          sectionProgress: { ...state.sectionProgress, [id]: p },
        })),
      setCurrentIndex: (i: number) =>
        set({
          currentIndex: Math.max(0, Math.min(levels.length - 1, i)),
        }),
      setGameMode: (on: boolean) => set({ gameMode: on }),
      setVoiceOn: (on: boolean) => set({ voiceOn: on }),
      setVoiceLast: (s: string) => set({ voiceLast: s }),
      setGestureOn: (on: boolean) => set({ gestureOn: on }),
      setGestureLast: (s: string) => set({ gestureLast: s }),
      setHudOpen: (on: boolean) => set({ hudOpen: on }),
      setHandPointer: (p: HandPointerState) => set({ handPointer: p }),
      pushToast: (icon: string, text: string) =>
        set((state) => ({
          toasts: [
            ...state.toasts.slice(-4),
            { id: Date.now() + Math.random(), icon, text },
          ],
        })),
      removeToast: (id: number) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
    }),
  ),
);
