// src/remotion/DemoVideo.tsx
import {
  useCurrentFrame,
  Style,
  Spring,
  Easing,
  interpolate,
  IFrame,
  Sequence,
  Video,
  Text,
  View,
  SequenceControls,
} from "remotion";
import React from "react";

const width = 1280;
const height = 720;
const fps = 30;
const durationInFrames = 450;

const useFadeIn = (delayFrames = 0) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame - delayFrames,
    [0, 20],
    [0, 1],
    { clamp: true, extrapolateLeft: 0, extrapolateRight: 1 }
  );
  const opacity = progress;
  const y = interpolate(frame - delayFrames, [0, 20], [30, 0], {
    clamp: true,
    extrapolateLeft: 0,
    extrapolateRight: 0,
  });
  return { opacity, y, transform: `translateY(${y}px)` };
};

const ScreenshotCard = ({ src, delayFrames }: { src: string; delayFrames?: number }) => {
  const { opacity, y, transform } = useFadeIn(delayFrames);
  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: width,
        height: height,
        opacity,
        transform,
        transition: `opacity 0.5s ease, transform 0.5s ease`,
      }}
    >
      <IFrame
        width={width}
        height={height}
        src={src}
        style={{ position: "absolute", top: 0, left: 0, width, height }}
      />
    </View>
  );
};

export const DemoVideo = () => {
  const frame = useCurrentFrame();

  return (
    <View style={{ backgroundColor: "#0f172a", width, height }}>
      <ScreenshotCard
        src={`/public/screenshots/01-landing.svg`}
        delayFrames={0}
      />
      <ScreenshotCard
        src={`/public/screenshots/02-elder-home.svg`}
        delayFrames={45}
      />
      <ScreenshotCard
        src={`/public/screenshots/03-medicines.svg`}
        delayFrames={90}
      />
      <ScreenshotCard
        src={`/public/screenshots/04-why-skipped.svg`}
        delayFrames={135}
      />
      <ScreenshotCard
        src={`/public/screenshots/05-health.svg`}
        delayFrames={180}
      />
      <ScreenshotCard
        src={`/public/screenshots/06-wellness.svg`}
        delayFrames={225}
      />
      <ScreenshotCard
        src={`/public/screenshots/07-caregiver.svg`}
        delayFrames={270}
      />
      <ScreenshotCard
        src={`/public/screenshots/08-features.svg`}
        delayFrames={315}
      />
      <ScreenshotCard
        src={`/public/screenshots/09-privacy.svg`}
        delayFrames={360}
      />
      <ScreenshotCard
        src={`/public/screenshots/10-closing.svg`}
        delayFrames={405}
      />

      <View
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          width: width,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          gap: 12,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <View
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: frame >= i * 45 && frame < (i + 1) * 45 ? "#38bdf8" : "#334155",
            }}
          />
        ))}
      </View>

      <Text
        style={{
          position: "absolute",
          top: 40,
          left: 40,
          fontSize: 32,
          fontWeight: "bold",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        MediMind Demo — SYNAPHEX 2026
      </Text>
    </View>
  );
};

DemoVideo.defaultProps = {
  id: "DemoVideo",
  durationInFrames,
  fps,
  width,
  height,
};
