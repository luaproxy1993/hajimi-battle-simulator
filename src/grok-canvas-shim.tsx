import * as React from "react";

// 独立网页版对 grok/canvas 的轻量替代实现
export const useState = React.useState;
export const useEffect = React.useEffect;
export const useLayoutEffect = React.useLayoutEffect;
export const useRef = React.useRef;
export const useCallback = React.useCallback;
export const useMemo = React.useMemo;
export const useReducer = React.useReducer;

export type CSSProperties = React.CSSProperties;
export type PointerEvent<T = Element> = React.PointerEvent<T>;
export type KeyboardEvent<T = Element> = React.KeyboardEvent<T>;
export type MouseEvent<T = Element> = React.MouseEvent<T>;
export type TouchEvent<T = Element> = React.TouchEvent<T>;
export type ReactNode = React.ReactNode;

export interface GrokTheme {
  kind: "dark" | "light";
  text: { primary: string; secondary: string };
  fill: { primary: string; secondary: string };
  border: { default: string };
  accent: string;
}

const DARK_THEME: GrokTheme = {
  kind: "dark",
  text: { primary: "#f5f0ff", secondary: "#c9bff0" },
  fill: { primary: "rgba(255,255,255,.14)", secondary: "rgba(255,255,255,.08)" },
  border: { default: "#4b3d86" },
  accent: "#ffd166",
};

export function useGrokTheme(): GrokTheme {
  return DARK_THEME;
}

function resolveAsset(src: string): string {
  if (!src.startsWith("asset:")) return src;
  const name = src.slice("asset:".length);
  const base = import.meta.env.BASE_URL || "./";
  if (name === "hajimi_battle_bgm" || name.endsWith(".mp3")) {
    return base + (name.endsWith(".mp3") ? name : name + ".mp3");
  }
  return base + name;
}

export function Audio(props: {
  src: string;
  alt?: string;
  loop?: boolean;
  width?: number | string;
  autoPlay?: boolean;
}) {
  return (
    <audio
      src={resolveAsset(props.src)}
      controls
      loop={props.loop}
      autoPlay={props.autoPlay}
      preload="auto"
      aria-label={props.alt}
      style={{
        width: props.width ?? "100%",
        height: 40,
        display: "block",
        borderRadius: 20,
        colorScheme: "dark",
      }}
    />
  );
}

export function Image(props: { src: string; alt: string; width?: number | string }) {
  return (
    <img
      src={resolveAsset(props.src)}
      alt={props.alt}
      style={{ width: props.width ?? "100%", height: "100%", objectFit: "contain", display: "block", background: "transparent" }}
    />
  );
}
