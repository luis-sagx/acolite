import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useVideoConfig,
} from "remotion";
import { Brand, Glyph, Network, Product } from "./PitchGraphics";
import type { Shot } from "./pitchPlan";
import "./pitchScene.css";

type SceneProps = {
  shot: Shot;
  sourceFrame: number;
  frame: number;
  footage: ReactNode;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.18, 0.76, 0.19, 1);
const cardGlyphs = ["pin", "link", "store"];

export function PitchScene({ shot, sourceFrame, frame, footage }: SceneProps) {
  const { fps } = useVideoConfig();
  const enter = interpolate(frame, [0, 0.66 * fps], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const heading = (
    <Interactive.Div
      name="Título de escena"
      className="pitch-heading"
      style={{ opacity: enter, translate: `0 ${(1 - enter) * 24}px` }}
    >
      <div className="pitch-kicker">{shot.chapter}</div>
      <h1>{shot.title}</h1>
      {shot.detail && <p>{shot.detail}</p>}
    </Interactive.Div>
  );

  if (shot.mode === "intro" || shot.mode === "close") {
    const opening = shot.mode === "intro";
    const reveal = interpolate(
      frame,
      opening ? [2.4 * fps, 3.16 * fps] : [0, 0.7 * fps],
      [0, 1],
      {
        ...clamp,
        easing: ease,
      },
    );
    // Source inspection found the first two seconds of the edit are usable.
    const cameraEnd = Math.round(4.4 * fps);
    const showCamera = opening && sourceFrame < cameraEnd;
    const cameraOpacity = interpolate(
      sourceFrame,
      [4.12 * fps, cameraEnd],
      [1, 0],
      clamp,
    );
    const centerX = opening
      ? interpolate(sourceFrame, [4.2 * fps, 5.1 * fps], [415, 0], {
          ...clamp,
          easing: ease,
        })
      : 0;

    return (
      <AbsoluteFill
        className={`pitch-scene pitch-brand-scene ${opening ? "pitch-opening" : "pitch-closing"}`}
      >
        <div className="pitch-orbit" style={{ rotate: `${frame * 0.08}deg` }} />
        {showCamera && (
          <div
            className="pitch-intro-shot"
            style={{ opacity: reveal * cameraOpacity }}
          >
            {footage}
          </div>
        )}
        <div
          className="pitch-brand-copy"
          style={{
            opacity: reveal,
            translate: `${centerX}px ${(1 - reveal) * 28}px`,
          }}
        >
          <Brand />
          <Interactive.Div
            name="Mensaje de marca"
            className="pitch-brand-title"
          >
            {shot.title}
          </Interactive.Div>
          <div className="pitch-brand-note">
            {opening ? "Comercio de barrio" : "Vecinos y negocios de barrio"}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (shot.mode === "product" || shot.mode === "graphic") {
    return (
      <AbsoluteFill
        className={`pitch-scene pitch-feature ${shot.mode === "graphic" ? "pitch-explainer" : ""}`}
      >
        <div className="pitch-feature-copy">
          {heading}
          {shot.screen && (
            <div className="pitch-prototype-tag">
              Vista del prototipo · Datos de ejemplo
            </div>
          )}
        </div>
        <div className="pitch-feature-art">
          {shot.screen && (
            <Product screen={shot.screen} frame={frame} focus={shot.focus} />
          )}
          {shot.diagram && <Network variant={shot.diagram} frame={frame} />}
        </div>
        <div className="pitch-corner-brand">
          <Brand />
        </div>
      </AbsoluteFill>
    );
  }

  if (shot.mode === "cards") {
    return (
      <AbsoluteFill className="pitch-scene pitch-card-scene">
        <div className="pitch-orbit" style={{ rotate: `${frame * 0.09}deg` }} />
        <div className="pitch-corner-brand">
          <Brand dark />
        </div>
        <div className="pitch-card-layout">
          <div>{heading}</div>
          <div className="pitch-card-stack">
            {shot.cards?.map((card, index) => {
              const start = (0.2 + index * 0.42) * fps;
              const opacity = interpolate(
                frame,
                [start, start + 0.68 * fps],
                [0, 1],
                {
                  ...clamp,
                  easing: ease,
                },
              );
              return (
                <Interactive.Div
                  name={card}
                  className="pitch-card"
                  key={card}
                  style={{ opacity, translate: `${(1 - opacity) * 42}px 0` }}
                >
                  <span>
                    <Glyph name={cardGlyphs[index]} size={37} />
                  </span>
                  {card}
                </Interactive.Div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill className="pitch-scene pitch-title-scene">
      <div className="pitch-orbit" style={{ rotate: `${frame * 0.1}deg` }} />
      <div className="pitch-corner-brand">
        <Brand />
      </div>
      <div className="pitch-title-copy">
        <div
          className="pitch-title-icon"
          style={{ opacity: enter, scale: 0.85 + 0.15 * enter }}
        >
          <Glyph name={shot.glyph ?? "spark"} size={55} />
        </div>
        {heading}
      </div>
    </AbsoluteFill>
  );
}
