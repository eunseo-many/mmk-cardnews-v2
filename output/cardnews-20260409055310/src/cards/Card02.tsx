import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { OLIVE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const ITEM2_IN = 36;
  const ITEM3_IN = 48;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const headerOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const item1Opacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const item1Y = interpolate(frame, [BODY_IN, BODY_IN + 12], [20, 0], { extrapolateRight: "clamp" });
  const item2Opacity = interpolate(frame, [ITEM2_IN, ITEM2_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const item2Y = interpolate(frame, [ITEM2_IN, ITEM2_IN + 12], [20, 0], { extrapolateRight: "clamp" });
  const item3Opacity = interpolate(frame, [ITEM3_IN, ITEM3_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const item3Y = interpolate(frame, [ITEM3_IN, ITEM3_IN + 12], [20, 0], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const routines = [
    {
      number: "01",
      title: "10초 호흡법",
      desc: "10을 세며 심호흡 — 자동 반응을 멈춰라",
      opacity: item1Opacity,
      translateY: item1Y,
    },
    {
      number: "02",
      title: "자리를 피하라",
      desc: "화장실, 물, 짧은 산책으로 공간 확보",
      opacity: item2Opacity,
      translateY: item2Y,
    },
    {
      number: "03",
      title: "메모하고 닫아라",
      desc: "쓰되 보내지 말 것, 다음 날 다시 읽어라",
      opacity: item3Opacity,
      translateY: item3Y,
    },
  ];

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-02.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(64,48,32,0.1) 0%, rgba(64,48,32,0.45) 100%)",
          }}
        />
      </div>
      <div
        style={{
          width: "100%",
          height: "45%",
          background: OLIVE.colors.background,
          padding: "44px 72px 90px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <h2
          style={{
            ...OLIVE.typography.headline,
            fontSize: 38,
            color: OLIVE.colors.primary,
            marginBottom: 28,
            opacity: headerOpacity,
            lineHeight: 1.2,
          }}
        >
          지금 당장 쓰는 3가지 루틴
        </h2>
        {routines.map((item) => (
          <div
            key={item.number}
            style={{
              display: "flex",
              alignItems: "flex-start",
              marginBottom: 18,
              opacity: item.opacity,
              transform: `translateY(${item.translateY}px)`,
            }}
          >
            <span
              style={{
                ...OLIVE.typography.body,
                fontSize: 30,
                fontWeight: 700,
                color: OLIVE.colors.accent,
                marginRight: 18,
                lineHeight: 1.4,
                flexShrink: 0,
                minWidth: 36,
              }}
            >
              {item.number}
            </span>
            <div>
              <span
                style={{
                  ...OLIVE.typography.body,
                  fontSize: 32,
                  fontWeight: 700,
                  color: OLIVE.colors.primary,
                  lineHeight: 1.35,
                }}
              >
                {item.title}
              </span>
              <span
                style={{
                  ...OLIVE.typography.body,
                  fontSize: 30,
                  color: OLIVE.colors.warm,
                  lineHeight: 1.35,
                }}
              >
                {" "}— {item.desc}
              </span>
            </div>
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 28,
            fontWeight: 300,
            letterSpacing: 3,
            color: `rgba(139,123,107,0.4)`,
            fontFamily: OLIVE.typography.body.fontFamily,
          }}
        >
          2 / 3
        </div>
      </div>
    </AbsoluteFill>
  );
};
