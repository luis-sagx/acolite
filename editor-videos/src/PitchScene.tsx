import type {ReactNode} from "react";
import {AbsoluteFill, Easing, Interactive, interpolate, useVideoConfig} from "remotion";
import {Brand, Glyph, Network, Product} from "./PitchGraphics";
import type {Shot} from "./pitchPlan";
import "./pitchScene.css";

type SceneProps = {shot: Shot; sourceFrame: number; frame: number; footage: ReactNode};
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const cameraSafeRanges = [
  [29, 46],
  [87.64, 94],
  [109, 117],
  [141, 149],
  [154, 181.72],
] as const;
const cameraInsetRanges = [
  [41.32, 46],
  [83, 87.64],
  [93.12, 100],
  [116.52, 121.32],
] as const;
const smallCameraInsetRanges = [
  [6.4, 27.6],
  [125.76, 141],
] as const;

export function PitchScene({shot, frame, footage}: SceneProps) {
  const {fps} = useVideoConfig();
  const sourceTime = (shot.start * fps + frame) / fps;
  const showCamera = cameraSafeRanges.some(([start, end]) => sourceTime >= start && sourceTime < end);
  const smallPresenterInset = smallCameraInsetRanges.some(([start, end]) => sourceTime >= start && sourceTime < end);
  const showPresenterInset = smallPresenterInset || cameraInsetRanges.some(([start, end]) => sourceTime >= start && sourceTime < end);
  const enter = interpolate(frame, [0, 0.66 * fps], [0, 1], {
    ...clamp, easing: Easing.bezier(.18,.76,.19,1),
  });
  const pan = interpolate(frame, [0, (shot.end - shot.start) * fps], [1.005, 1.015], clamp);
  const video = (className: string, zoom = pan) => (
    <div className={className}>
      <div className="pitch-footage" style={{scale: zoom}}>{footage}</div>
    </div>
  );
  const presenterInset = showPresenterInset && (
    <div className={`pitch-presenter-inset${smallPresenterInset ? " pitch-presenter-inset--small" : ""}`}>
      {video("pitch-inset-frame", 1)}
    </div>
  );
  const heading = (
    <Interactive.Div name="Título de escena" className="pitch-heading"
      style={{opacity: enter, translate: `0 ${(1-enter)*24}px`}}>
      <div className="pitch-kicker">{shot.chapter}</div>
      <h1>{shot.title}</h1>
      {shot.detail && <p>{shot.detail}</p>}
    </Interactive.Div>
  );

  if ((shot.mode === "presenter" || shot.mode === "split") && !showCamera) {
    return (
      <AbsoluteFill className="pitch-scene pitch-brand-scene" style={{alignItems: "center", justifyContent: "center", textAlign: "center"}}>
        <div className="pitch-orbit" />
        <div className={showPresenterInset ? "pitch-title-only-copy pitch-title-only-copy--with-inset" : "pitch-title-only-copy"}>
          <div className="pitch-kicker" style={{marginBottom: 18}}>{shot.chapter}</div>
          <h1 style={{font: "640 82px/.99 Fraunces, Georgia, serif", letterSpacing: "-.04em", whiteSpace: "pre-line", margin: "0 0 20px"}}>{shot.title}</h1>
          {shot.detail && <p style={{fontSize: 30, margin: 0}}>{shot.detail}</p>}
        </div>
        {presenterInset}
        <div className="pitch-corner-brand"><Brand /></div>
      </AbsoluteFill>
    );
  }

  if (shot.mode === "presenter") {
    return (
      <AbsoluteFill className="pitch-scene pitch-camera">
        {video("pitch-full-frame")}
        <div className="pitch-shade" />
        <div className="pitch-camera-brand"><Brand dark /></div>
        <div className="pitch-lower-third">{heading}</div>
      </AbsoluteFill>
    );
  }

  if (shot.mode === "intro" || shot.mode === "close") {
    const opening = shot.mode === "intro";
    const reveal = interpolate(frame, opening ? [2.4*fps, 3.36*fps] : [0, .7*fps], [0,1], {
      ...clamp, easing: Easing.bezier(.22,1,.36,1),
    });
    const introCameraOpacity = interpolate(frame, [5.9*fps, 6.4*fps], [1, 0], clamp);
    return (
      <AbsoluteFill className={`pitch-scene pitch-brand-scene ${opening ? "pitch-opening" : "pitch-closing"}`}>
        <div className="pitch-orbit" style={{rotate: `${frame * .08}deg`}} />
        {opening && sourceTime < 6.4 && <div className="pitch-intro-shot" style={{opacity: reveal * introCameraOpacity}}>{video("pitch-box")}</div>}
        <div className="pitch-brand-copy" style={{opacity: reveal, translate: `0 ${(1-reveal)*28}px`}}>
          <Brand />
          <Interactive.Div name="Mensaje de marca" className="pitch-brand-title">{shot.title}</Interactive.Div>
          <div className="pitch-brand-note">{opening ? "Comercio de barrio" : "Vecinos y negocios de barrio"}</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (shot.mode === "product" || shot.mode === "graphic") {
    return (
      <AbsoluteFill className={`pitch-scene pitch-feature ${shot.mode === "graphic" ? "pitch-explainer" : ""}`}>
        <div className="pitch-feature-copy">
          {heading}
          {shot.screen && <div className="pitch-prototype-tag">Vista del prototipo · Datos de ejemplo</div>}
        </div>
        <div className="pitch-feature-art">
          {shot.screen && <Product screen={shot.screen} frame={frame} focus={shot.focus} />}
          {shot.diagram && <Network variant={shot.diagram} frame={frame} />}
        </div>
        {presenterInset}
        <div className="pitch-corner-brand"><Brand /></div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill className="pitch-scene pitch-split">
      <div className="pitch-split-image">{video("pitch-box")}</div>
      {presenterInset}
      <div className="pitch-split-copy">
        {heading}
        {shot.cards?.map((card, index) => {
          const opacity = interpolate(frame, [7 + index * 6, 20 + index * 6], [0, 1], clamp);
          return (
            <Interactive.Div name={card} className="pitch-card" key={card}
              style={{opacity, translate: `${(1-opacity)*28}px 0`}}>
              <Glyph name={index === 0 ? "pin" : index === 1 ? "link" : "store"} size={30} />
              {card}
            </Interactive.Div>
          );
        })}
        {!shot.cards && <div className="pitch-accent-rule" style={{scale: `${enter} 1`}} />}
      </div>
    </AbsoluteFill>
  );
}
