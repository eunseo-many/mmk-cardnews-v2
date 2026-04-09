import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

// FullBleed — 청계천
export const Card04: React.FC<CardProps> = ({ durationInFrames }) => {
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
        src={staticFile("card-04.png")}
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
          # 4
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
          청계천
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
          서울 도심을 가로지르는 수변 러닝 코스. 공공 미술과 역사 명소를 지나며 도시의 숨결을 느낀다.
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
          청계광장 출발 · 왕복 자유 구성 · 편의시설 완비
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
        4 / 7
      </div>
    </AbsoluteFill>
  );
};
