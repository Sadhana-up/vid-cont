import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {colors} from "../theme";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  const driftX = Math.sin(frame / 110) * 90;
  const driftY = Math.cos(frame / 140) * 60;
  const pulse = interpolate(Math.sin(frame / 45), [-1, 1], [0.75, 1]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 18% 12%, #13264A 0%, ${colors.bg} 46%, ${colors.bgDeep} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(143, 196, 255, 0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "46px 46px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 42%, black 30%, transparent 100%)",
          opacity: 0.55,
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          left: -280 + driftX,
          top: -360 + driftY,
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(56, 189, 248, 0) 68%)",
          filter: "blur(20px)",
          opacity: pulse,
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 860,
          height: 860,
          borderRadius: "50%",
          right: -300 - driftX * 0.6,
          bottom: -420 - driftY * 0.7,
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.22) 0%, rgba(167, 139, 250, 0) 68%)",
          filter: "blur(22px)",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(4, 8, 18, 0.28) 0%, rgba(4, 8, 18, 0) 24%, rgba(4, 8, 18, 0.5) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
