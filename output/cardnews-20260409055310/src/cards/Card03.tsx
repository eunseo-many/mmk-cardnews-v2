import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { OLIVE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 27;
  const CTA_IN = 42;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [28, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [CTA_IN, CTA_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-03.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: OLIVE.overlay.closing,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "0 80px 120px 80px",
        }}
      >
        <h2
          style={{
            ...OLIVE.typography.headline,
            fontSize: 54,
            lineHeight: 1.25,
            color: OLIVE.colors.background,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 24,
          }}
        >
          매일의 작은 습관이<br />감정 조절의 근육을 키운다
        </h2>
        <p
          style={{
            ...OLIVE.typography.body,
            fontSize: 34,
            lineHeight: 1.6,
            color: `rgba(240,232,213,0.82)`,
            opacity: bodyOpacity,
            marginBottom: 32,
          }}
        >
          분노를 없애려 하지 말고,<br />다스리는 법을 훈련하라
        </p>
        <div
          style={{
            display: "inline-block",
            borderTop: `2px solid ${OLIVE.colors.accent}`,
            paddingTop: 20,
            opacity: ctaOpacity,
          }}
        >
          <span
            style={{
              ...OLIVE.typography.body,
              fontSize: 32,
              fontWeight: 700,
              color: OLIVE.colors.accent,
              letterSpacing: "0.05em",
            }}
          >
            오늘부터 10초부터 시작해보자
          </span>
        </div>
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
        3 / 3
      </div>
    </AbsoluteFill>
  );
};
