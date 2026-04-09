import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

// FullBleed — 한강 러닝길 #1 + 클로징
export const Card07: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const CTA_IN = 36;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [CTA_IN, CTA_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-07.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* POPEYE closing overlay — gentle */}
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
        {/* Rank — gold accent for #1 */}
        <div
          style={{
            ...POPEYE.typography.headline,
            fontSize: 30,
            color: "#D4B483",
            letterSpacing: "0.15em",
            marginBottom: 16,
            opacity: bodyOpacity,
          }}
        >
          # 1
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
          한강 러닝길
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
          서울의 심장을 달린다. 100km 무제한 강변 경로, 연중무휴, 새벽부터 야경까지. 서울마라톤 공식 코스.
        </p>

        {/* Info */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 400,
            color: "rgba(255,255,255,0.55)",
            marginBottom: 28,
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          전 구간 무료 · 연중무휴 · 지하철 접근 가능
        </div>

        {/* CTA */}
        <div
          style={{
            display: "inline-block",
            borderTop: "1px solid rgba(255,255,255,0.4)",
            paddingTop: 20,
            opacity: ctaOpacity,
          }}
        >
          <span
            style={{
              ...POPEYE.typography.headline,
              fontSize: 32,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.12em",
            }}
          >
            지금 바로 달려보세요
          </span>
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
        7 / 7
      </div>
    </AbsoluteFill>
  );
};
