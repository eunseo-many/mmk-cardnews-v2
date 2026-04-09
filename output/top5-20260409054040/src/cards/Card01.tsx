import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* POPEYE cover overlay — gentle warm gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: POPEYE.overlay.cover,
        }}
      />

      {/* Top label */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 80,
          opacity: bodyOpacity,
          ...POPEYE.typography.headline,
          fontSize: 28,
          color: "rgba(255,255,255,0.5)",
          letterSpacing: "0.20em",
        }}
      >
        SEOUL RUNNING
      </div>

      {/* Bottom text block */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 80,
          right: 80,
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 400,
            letterSpacing: "0.10em",
            color: "#4A7C9E",
            marginBottom: 20,
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          러너라면 꼭 가봐야 할
        </div>

        <h2
          style={{
            ...POPEYE.typography.headline,
            fontSize: 68,
            lineHeight: 1.15,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            margin: 0,
            marginBottom: 24,
            whiteSpace: "pre-line",
          }}
        >
          {"서울 러닝\n명소 TOP 5"}
        </h2>

        <p
          style={{
            fontSize: 34,
            fontWeight: 300,
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.55,
            margin: 0,
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          한강부터 남산까지, 서울에서 달리기 좋은 5곳
        </p>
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
        1 / 7
      </div>
    </AbsoluteFill>
  );
};
