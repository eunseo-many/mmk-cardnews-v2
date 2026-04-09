import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { OLIVE } from "../magazine-styles";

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
  const tagOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [28, 0], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: OLIVE.overlay.cover,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "0 80px 110px 80px",
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 400,
            letterSpacing: "0.15em",
            color: OLIVE.colors.accent,
            marginBottom: 24,
            opacity: tagOpacity,
            fontFamily: OLIVE.typography.body.fontFamily,
            textTransform: "uppercase" as const,
          }}
        >
          직장 생존 가이드
        </div>
        <h2
          style={{
            ...OLIVE.typography.headline,
            fontSize: 56,
            lineHeight: 1.2,
            color: OLIVE.colors.background,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 20,
          }}
        >
          직장에서 화나는 건<br />당연하다
        </h2>
        <p
          style={{
            ...OLIVE.typography.body,
            fontSize: 36,
            lineHeight: 1.55,
            color: `rgba(240,232,213,0.85)`,
            opacity: subOpacity,
          }}
        >
          어떻게 다스리느냐가 프로의 차이
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(240,232,213,0.4)",
          fontFamily: OLIVE.typography.body.fontFamily,
        }}
      >
        1 / 3
      </div>
    </AbsoluteFill>
  );
};
