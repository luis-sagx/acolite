import {
  AbsoluteFill,
  Html5Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PitchCaptions } from "./PitchCaptions";
import { PitchScene } from "./PitchScene";
import cuts from "./cuts.json";
import { shots, type Shot } from "./pitchPlan";

type Cut = (typeof cuts)[number];

type EditedCut = Cut & {
  from: number;
  duration: number;
};

export const PITCH_FPS = 25;

const editedCuts: EditedCut[] = cuts.reduce<EditedCut[]>((timeline, cut) => {
  const previous = timeline[timeline.length - 1];
  timeline.push({
    ...cut,
    from: previous ? previous.from + previous.duration : 0,
    duration: cut.endFrame - cut.startFrame,
  });
  return timeline;
}, []);

export const pitchDuration = editedCuts.reduce(
  (frames, cut) => frames + cut.duration,
  0,
);

const shotParts = editedCuts.flatMap((cut) =>
  shots.flatMap((shot, shotIndex) => {
    const shotStart = Math.round(shot.start * PITCH_FPS);
    const startFrame = Math.max(shotStart, cut.startFrame);
    const endFrame = Math.min(Math.round(shot.end * PITCH_FPS), cut.endFrame);
    if (endFrame <= startFrame) return [];
    return [
      {
        shot,
        shotIndex,
        startFrame,
        from: cut.from + startFrame - cut.startFrame,
        duration: endFrame - startFrame,
      },
    ];
  }),
);

const ScenePart = ({
  shot,
  startFrame,
}: {
  shot: Shot;
  startFrame: number;
}) => {
  const localFrame = useCurrentFrame();
  const sourceFrame = startFrame + localFrame;
  const sceneFrame = sourceFrame - Math.round(shot.start * PITCH_FPS);

  return (
    <PitchScene
      shot={shot}
      sourceFrame={sourceFrame}
      frame={sceneFrame}
      footage={
        <OffthreadVideo
          name="Presentador · cámara original"
          src={staticFile("acolite/presenter.mp4")}
          trimBefore={startFrame}
          muted
          style={{
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "cover",
          }}
        />
      }
    />
  );
};

const CaptionTrack = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cut = editedCuts.find(
    ({ from, duration }) => frame >= from && frame < from + duration,
  );
  if (!cut) return null;

  const sourceFrame = cut.startFrame + frame - cut.from;
  return (
    <PitchCaptions
      cutStartFrame={cut.startFrame}
      sourceMs={(sourceFrame * 1000) / fps}
    />
  );
};

export const AcolitePitch = () => (
  <AbsoluteFill style={{ backgroundColor: "#251938" }}>
    {shotParts.map(({ shot, shotIndex, startFrame, from, duration }) => (
      <Sequence
        key={from}
        name={`Escena ${shotIndex + 1} · ${shot.mode}`}
        from={from}
        durationInFrames={duration}
      >
        <ScenePart shot={shot} startFrame={startFrame} />
      </Sequence>
    ))}
    {editedCuts.map(({ from, startFrame, duration }, index) => (
      <Sequence
        key={from}
        name={`Voz original · toma ${index + 1}`}
        from={from}
        durationInFrames={duration}
        layout="none"
      >
        <Html5Audio
          src={staticFile("acolite/voice.m4a")}
          trimBefore={startFrame}
          // De-click splice boundaries without lowering the main narration.
          volume={(frame) =>
            Math.min(1, (frame + 1) / 2, (duration - frame) / 2)
          }
        />
      </Sequence>
    ))}
    <Sequence name="Subtítulos · español" layout="none">
      <CaptionTrack />
    </Sequence>
  </AbsoluteFill>
);
