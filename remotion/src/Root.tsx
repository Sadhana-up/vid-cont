import React from "react";
import {Composition} from "remotion";
import {DEMO_LESSON} from "./defaultLesson";
import {LessonVideo} from "./Lesson";
import {buildTimeline} from "./timeline";
import type {Lesson} from "./types";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Lesson"
      component={LessonVideo}
      durationInFrames={buildTimeline(DEMO_LESSON).totalFrames}
      fps={DEMO_LESSON.fps || 30}
      width={DEMO_LESSON.width || 1920}
      height={DEMO_LESSON.height || 1080}
      defaultProps={DEMO_LESSON}
      calculateMetadata={({props}) => {
        const timeline = buildTimeline(props as Lesson);
        return {
          durationInFrames: timeline.totalFrames,
          fps: timeline.fps,
          width: timeline.width,
          height: timeline.height,
        };
      }}
    />
  );
};
