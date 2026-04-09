import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

// TextOnly — intro card on dark background
export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const accentOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: POPEYE.colors.primary,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 88px",
        opacity: fadeOut,
      }}
    >
      {/* Top small label */}
      <div
        style={{
          ...POPEYE.typography.headline,
          fontSize: 28,
          color: "#4A7C9E",
          letterSpacing: "0.20em",
          marginBottom: 48,
          opacity: accentOpacity,
        }}
      >
        서울 × 러닝
      </div>

      {/* Main quote */}
      <h2
        style={{
          fontSize: 56,
          fontWeight: 700,
          color: "#FFFFFF",
          lineHeight: 1.35,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          margin: 0,
          marginBottom: 40,
          fontFamily: "'Noto Sans KR', sans-serif",
          whiteSpace: "pre-line",
        }}
      >
        {"지하철 한 정거장 거리에\n100km 러닝 코스가 있다"}
      </h2>

      {/* Divider */}
      <div
        style={{
          width: 60,
          height: 2,
          background: "#4A7C9E",
          marginBottom: 36,
          opacity: bodyOpacity,
        }}
      />

      {/* Body text */}
      <p
        style={{
          fontSize: 36,
          fontWeight: 300,
          color: "rgba(255,255,255,0.65)",
          lineHeight: 1.65,
          margin: 0,
          opacity: bodyOpacity,
          fontFamily: "'Noto Sans KR', sans-serif",
        }}
      >
        코로나 이후 서울에서 가장 빠르게 성장하는 라이프스타일, 러닝. 평지부터 산악까지, 모든 러너를 위한 도시.
      </p>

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
        2 / 7
      </div>
    </AbsoluteFill>
  );
};
