import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useRemembered } from "~/features/memory/useRemembered";
import { useLocale } from "~/i18n/locale";
import {
  drawKeyedVoice,
  drawKeys,
  drawSpeaker,
  speakerState,
  type ToneKey,
} from "../drawings/tone";
import { type DcsCode, dcsCodes, dcsLength } from "../signal";
import { Card, Choice, Row, Select } from "./controls";
import { Lane } from "./Scene";
import { useStage } from "./Stage";

const tones = ["67.0", "100.0", "141.3", "203.5"] as const;

type Tone = (typeof tones)[number];

/** What one radio sends and what the other waits for. */
type Pair<T> = { sent: T; expected: T };

const bothIn =
  <T,>(options: readonly T[]) =>
  ({ sent, expected }: Pair<T>) =>
    options.includes(sent) && options.includes(expected);

/** Bits of a DCS code read per second, slow enough to follow. */
const readingSpeed = 5;

/** CTCSS and DCS: the speaker only opens with the right key. */
export function ToneLab() {
  const { t } = useTranslation("voice-modes");
  const locale = useLocale();
  const { now, paused } = useStage();
  const [kind, setKind] = useRemembered<ToneKey["kind"]>(
    "voice-modes.tone.kind",
    "ctcss",
    { valid: (value) => value === "ctcss" || value === "dcs" },
  );
  const [tone, setTone] = useRemembered<Pair<Tone>>(
    "voice-modes.tone.ctcss",
    { sent: "100.0", expected: "100.0" },
    { valid: bothIn(tones) },
  );
  const [code, setCode] = useRemembered<Pair<DcsCode>>(
    "voice-modes.tone.dcs",
    { sent: "023", expected: "023" },
    { valid: bothIn(dcsCodes) },
  );
  /** When the radio began reading the current code. */
  const [since, setSince] = useState(0);

  const keyAt = (time: number): ToneKey => {
    if (kind === "ctcss") {
      return { kind, sent: +tone.sent, expected: +tone.expected };
    }
    // Paused, the reading would never end: show it finished.
    const read = paused
      ? dcsLength
      : Math.min(dcsLength, (time - since) * readingSpeed);
    return { kind, ...code, read };
  };

  const toneOptions = tones.map((value) => ({
    value,
    label: `${Number(value).toLocaleString(locale, { minimumFractionDigits: 1 })} Hz`,
  }));
  const codeOptions = dcsCodes.map((value) => ({ value, label: `D${value}` }));
  const changeCode = (change: Partial<typeof code>) => {
    setCode({ ...code, ...change });
    setSince(now());
  };

  return (
    <Card>
      <Choice
        label={t("tone.kind")}
        options={[
          { value: "ctcss", label: t("tone.ctcss.option") },
          { value: "dcs", label: t("tone.dcs.option") },
        ]}
        value={kind}
        onChange={(next) => {
          setKind(next);
          setSince(now());
        }}
      />
      <Row>
        {kind === "ctcss" ? (
          <>
            <Select
              label={t("tone.sent")}
              options={toneOptions}
              value={tone.sent}
              onChange={(sent) => setTone({ ...tone, sent })}
            />
            <Select
              label={t("tone.expected")}
              options={toneOptions}
              value={tone.expected}
              onChange={(expected) => setTone({ ...tone, expected })}
            />
          </>
        ) : (
          <>
            <Select
              label={t("tone.sent")}
              options={codeOptions}
              value={code.sent}
              onChange={(sent) => changeCode({ sent })}
            />
            <Select
              label={t("tone.expected")}
              options={codeOptions}
              value={code.expected}
              onChange={(expected) => changeCode({ expected })}
            />
          </>
        )}
      </Row>
      <Lane
        title={t("tone.arrives")}
        note={t(`tone.${kind}.arrivesNote`)}
        label={t("tone.arrivesDrawing")}
        height="h-29"
        draw={(pen, time) => drawKeyedVoice(pen, time, keyAt(time))}
      />
      <Lane
        title={t(`tone.${kind}.key`)}
        note={t(`tone.${kind}.keyNote`)}
        label={t("tone.keyDrawing")}
        height="h-18"
        draw={(pen, time) => drawKeys(pen, time, keyAt(time))}
      />
      <Lane
        title={t("tone.speaker")}
        label={t("tone.speakerDrawing")}
        height="h-16"
        draw={(pen, time) => drawSpeaker(pen, time, keyAt(time))}
        reading={(time) => t(`tone.state.${speakerState(keyAt(time))}`)}
      />
    </Card>
  );
}
