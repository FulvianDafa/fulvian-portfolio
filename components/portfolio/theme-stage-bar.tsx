"use client";

import { useSyncExternalStore } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { portfolioAudio } from "@/lib/portfolio/theme-audio";
import { usePortfolioTheme } from "./theme-provider";

const serverAudioSnapshot = {
  playing: false,
  muted: false,
  lyric: "Cant del Barça: Ready",
};

let cachedSnapshot = serverAudioSnapshot;
function getStableAudioSnapshot() {
  const next = portfolioAudio.getState();
  if (
    cachedSnapshot.playing === next.playing &&
    cachedSnapshot.muted === next.muted &&
    cachedSnapshot.lyric === next.lyric
  ) {
    return cachedSnapshot;
  }
  cachedSnapshot = next;
  return cachedSnapshot;
}

export function ThemeStageBar() {
  const { theme } = usePortfolioTheme();
  const audio = useSyncExternalStore(
    portfolioAudio.subscribe,
    getStableAudioSnapshot,
    () => serverAudioSnapshot,
  );

  if (theme === "ironman") {
    return (
      <div
        className="theme-stage-bar stage-bar-ironman"
        role="region"
        aria-label="Stark edition specification bar"
      >
        <div className="container stage-bar-inner">
          <div className="stage-bar-left">
            <span className="stage-edition-tag">EDITION 03 / STARK MK-85</span>
            <span className="stage-divider" aria-hidden="true" />
            <span className="stage-meta hide-mobile">
              AEROSPACE &amp; QA SPECIFICATION
            </span>
          </div>
          <div className="stage-bar-right">
            <button
              type="button"
              className="stage-audio-btn"
              onClick={() => portfolioAudio.toggleMute(theme)}
              aria-pressed={!audio.muted}
              aria-label={
                audio.muted
                  ? "Enable transition sound effects"
                  : "Mute transition sound effects"
              }
            >
              {audio.muted ? (
                <VolumeX size={13} aria-hidden="true" />
              ) : (
                <Volume2 size={13} aria-hidden="true" />
              )}
              <span>{audio.muted ? "Sound FX: Off" : "Sound FX: On"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "barcelona") {
    return (
      <div
        className="theme-stage-bar stage-bar-barcelona"
        role="region"
        aria-label="FC Barcelona Matchday and Anthem player"
      >
        <div className="container stage-bar-inner">
          <div className="stage-bar-left">
            <span className="stage-edition-tag">
              EDITION 04 / FC BARCELONA 1899
            </span>
            <span className="stage-divider hide-mobile" aria-hidden="true" />
            <span className="stage-meta hide-mobile">MÉS QUE UN CLUB</span>
          </div>
          <div className="barca-player">
            <div
              className="barca-equalizer"
              data-playing={audio.playing}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
            </div>
            <span className="barca-lyric">{audio.lyric}</span>
            <button
              type="button"
              className="stage-audio-btn barca-play-btn"
              onClick={() => portfolioAudio.toggleBarcaAnthem()}
              aria-pressed={audio.playing}
              aria-label={
                audio.playing
                  ? "Pause Cant del Barça anthem"
                  : "Play Cant del Barça anthem"
              }
            >
              {audio.playing ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
              <span>{audio.playing ? "Pause Anthem" : "Play Anthem"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
