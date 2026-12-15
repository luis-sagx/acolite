import { Composition } from "remotion";
import { AcolitePitch, PITCH_FPS, pitchDuration } from "./Composition";

export const RemotionRoot = () => (
  <Composition
    id="AcolitePitch"
    component={AcolitePitch}
    durationInFrames={pitchDuration}
    fps={PITCH_FPS}
    width={1920}
    height={1080}
  />
);
