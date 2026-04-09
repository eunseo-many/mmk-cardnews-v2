import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

// FullBleed — 남산공원
export const Card05: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-05.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* POPEYE content overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: POPEYE.overlay.content,
        }}
      />

      {/* Bottom text block */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 80,
          right: 80,
        }}
      >
        {/* Rank */}
        <div
          style={{
            ...POPEYE.typography.headline,
            fontSize: 30,
            color: "#4A7C9E",
            letterSpacing: "0.15em",
            marginBottom: 16,
            opacity: bodyOpacity,
          }}
        >
          # 3
        </div>

        {/* Title */}
        <h2
          style={{
            ...POPEYE.typography.headline,
            fontSize: 60,
            lineHeight: 1.15,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            margin: 0,
            marginBottom: 20,
          }}
        >
          남산공원
        </h2>

        {/* Description */}
        <p
          style={{
            fontSize: 34,
            fontWeight: 300,
            color: "rgba(255,255,255,0.82)",
            lineHeight: 1.6,
            margin: 0,
            marginBottom: 20,
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          서울 중심에서 만나는 산악 러닝. 정상까지 2km 급경사를 오르면 360도 파노라마가 기다린다.
        </p>

        {/* Info */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 400,
            color: "rgba(255,255,255,0.55)",
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          회현역·명동역 · 풀코스 10km · 정상 고도 270m
        </div>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.4)",
        }}
      >
        5 / 7
      </div>
    </AbsoluteFill>
  );
};
