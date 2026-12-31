import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from "remotion";
import {Background} from "./components/Background";
import {Chrome} from "./components/Chrome";
import {SceneStage} from "./components/SceneStage";
import {ThemeProvider} from "./ThemeContext";
import {resolveTheme} from "./themes";
import {buildTimeline} from "./timeline";
import type {Lesson} from "./types";

export const LessonVideo: React.FC<Lesson> = (lesson) => {
  const {fps} = useVideoConfig();
  const timeline = buildTimeline({...lesson, fps: lesson.fps || fps});
  const {scenes} = timeline;
  const theme = resolveTheme(lesson);

  return (
    <ThemeProvider theme={theme}>
      <AbsoluteFill style={{background: theme.colors.bgDeep}}>
        <Background />

        {scenes.map((scene, index) => (
          <Sequence
            key={scene.id}
            from={scene.start_frame}
            durationInFrames={scene.duration_in_frames}
          >
            {scene.audio_url ? (
              <Audio src={staticFile(scene.audio_url)} />
            ) : null}
            <SceneStage
              scene={scene}
              index={index}
              total={scenes.length}
              lesson={lesson}
              duration={scene.duration_in_frames}
            />
          </Sequence>
        ))}

        <Chrome lesson={lesson} scenes={scenes} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
