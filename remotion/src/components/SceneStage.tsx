import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {clamp} from "../anim";
import type {SceneProps} from "../types";
import {BulletListScene} from "../scenes/BulletListScene";
import {DiagramScene} from "../scenes/DiagramScene";
import {EquationScene} from "../scenes/EquationScene";
import {TitleScene} from "../scenes/TitleScene";

export const SceneStage: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const {scene, duration} = props;
  const edge = Math.min(9, Math.max(3, Math.floor(duration / 8)));
  const opacity = Math.min(
    clamp(frame / edge),
    clamp((duration - 1 - frame) / edge),
  );

  const visualType = scene.visual?.type || "title";

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateY(${interpolate(frame, [0, edge], [8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}px)`,
      }}
    >
      {visualType === "bullets" ? (
        <BulletListScene {...props} />
      ) : visualType === "diagram" ? (
        <DiagramScene {...props} />
      ) : visualType === "equation" ? (
        <EquationScene {...props} />
      ) : (
        <TitleScene {...props} />
      )}
    </AbsoluteFill>
  );
};
