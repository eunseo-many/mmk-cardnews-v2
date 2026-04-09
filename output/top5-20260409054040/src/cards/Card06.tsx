import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

// Split — 여의도 한강공원, image top + text bottom
export const Card06: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      {/* Image top 55% */}
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-06.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 80,
            background: `linear-gradient(to bottom, transparent, ${POPEYE.colors.background})`,
          }}
        />
      </div>

      {/* Text bottom 45% */}
      <div
        style={{
          width: "100%",
          flex: 1,
          background: POPEYE.colors.background,
          padding: "44px 72px 90px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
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
          # 2
        </div>

        {/* Title */}
        <h2
          style={{
            ...POPEYE.typography.headline,
            fontSize: 48,
            lineHeight: 1.2,
            color: POPEYE.colors.primary,
            opacity: titleOpacity,
            margin: 0,
            marginBottom: 18,
          }}
        >
          여의도 한강공원
        </h2>

        {/* Description */}
        <p
          style={{
            fontSize: 34,
            fontWeight: 300,
            color: "#555",
            lineHeight: 1.6,
            margin: 0,
            marginBottom: 18,
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          완전 평탄 5~6km 루프. 강남 스카이라인을 바라보며 달리는 서울의 클래식 코스. 버드나무 숲이 포토존.
        </p>

        {/* Info */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 400,
            color: POPEYE.colors.muted,
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          5호선 여의나루역 · 5~6km 루프 · 초보~중급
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
            color: "rgba(0,0,0,0.3)",
          }}
        >
          6 / 7
        </div>
      </div>
    </AbsoluteFill>
  );
};
