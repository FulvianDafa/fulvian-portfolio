"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { portfolioAudio } from "@/lib/portfolio/theme-audio";

// "OFFICIAL FC BARCELONA ANTHEM | Cant del Barça" on the club's own channel.
const VIDEO = "9JdugskAcS0";

export const useAnthemPlaying = () =>
  useSyncExternalStore(
    portfolioAudio.subscribe,
    () => portfolioAudio.getState().playing,
    () => false,
  );

/** The club's YouTube recording. Nothing loads from YouTube until Play is pressed. */
export function AnthemPlayer() {
  const playing = useAnthemPlaying();
  return playing ? <Player /> : null;
}

function Player() {
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const onViolation = (event: SecurityPolicyViolationEvent) => {
      if (event.blockedURI.includes("youtube")) setBlocked(true);
    };
    document.addEventListener("securitypolicyviolation", onViolation);
    return () => document.removeEventListener("securitypolicyviolation", onViolation);
  }, []);

  return (
    <aside className="anthem-player" aria-label="Cant del Barça">
      <div className="anthem-player-head">
        <a href={`https://www.youtube.com/watch?v=${VIDEO}`} target="_blank" rel="noopener noreferrer">
          Cant del Barça on YouTube
        </a>
        <button type="button" aria-label="Close player" onClick={() => portfolioAudio.stopBarcaAnthem()}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      {blocked ? (
        <p>The player can’t load on this page. Use the link above to hear the anthem.</p>
      ) : (
        <iframe
          src={`https://www.youtube.com/embed/${VIDEO}?autoplay=1&playsinline=1&rel=0`}
          title="Official FC Barcelona anthem, Cant del Barça"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      )}
    </aside>
  );
}
