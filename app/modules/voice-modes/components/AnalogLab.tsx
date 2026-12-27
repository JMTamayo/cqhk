import { useState } from "react";
import { useTranslation } from "react-i18next";
import { between, useRemembered } from "~/features/memory/useRemembered";
import {
  type AnalogSignal,
  analogReading,
  drawAir,
  drawRecovered,
  drawVoice,
} from "../drawings/analog";
import { position, voicePhase, voiceRate } from "../signal";
import { Card, Row, Slider } from "./controls";
import { Lane } from "./Scene";
import { useStage } from "./Stage";

/** A voice, the AM or FM wave that carries it and what the radio recovers. */
export function AnalogLab({ mode }: { mode: "am" | "fm" }) {
  const { t } = useTranslation("voice-modes");
  const { now } = useStage();
  const [volume, setVolume] = useRemembered<number>(
    `voice-modes.${mode}.volume`,
    85,
    {
      valid: between(10, 100),
    },
  );
  const [noise, setNoise] = useRemembered<number>(
    `voice-modes.${mode}.noise`,
    15,
    {
      valid: between(0, 100),
    },
  );
  const [pitch, setPitch] = useRemembered<number>(
    `voice-modes.${mode}.pitch`,
    90,
    {
      valid: between(50, 180),
    },
  );
  /** Keeps the voice where it was when the pitch changes. */
  const [shift, setShift] = useState(0);

  const changePitch = (next: number) => {
    setShift(shift + voicePhase(now(), pitch) - voicePhase(now(), next));
    setPitch(next);
  };

  const signalAt = (time: number): AnalogSignal => ({
    mode,
    newest: position(time),
    phase: voicePhase(time, pitch) + shift,
    rate: voiceRate(pitch),
    volume: volume / 100,
    noise: noise / 100,
  });

  return (
    <Card>
      <Row>
        <Slider
          label={t("analog.volume")}
          min={10}
          value={volume}
          onChange={setVolume}
        />
        <Slider
          label={t("analog.pitch")}
          min={50}
          max={180}
          value={pitch}
          onChange={changePitch}
        />
        <Slider label={t("analog.noise")} value={noise} onChange={setNoise} />
      </Row>
      <Lane
        title={t("analog.voice")}
        label={t("analog.voiceDrawing")}
        height="h-16"
        draw={(pen, time) => drawVoice(pen, signalAt(time))}
      />
      <Lane
        title={t(`analog.${mode}.air`)}
        note={t(`analog.${mode}.airNote`)}
        label={t(`analog.${mode}.airDrawing`)}
        height="h-31"
        draw={(pen, time) => drawAir(pen, signalAt(time))}
        reading={(time, width) => {
          const percent = Math.round(
            100 * analogReading(signalAt(time), width),
          );
          return `${t(`analog.${mode}.reading`)}: ${percent} %`;
        }}
      />
      <Lane
        title={t("analog.recovered")}
        note={t("analog.dashed")}
        label={t(`analog.${mode}.recoveredDrawing`)}
        height="h-18"
        draw={(pen, time) => drawRecovered(pen, signalAt(time))}
      />
    </Card>
  );
}
