"use client";

import { useEffect, useRef, useState } from "react";

const SHOTS = 5;
const zones = [
  "Top left", "Top centre", "Top right",
  "Bottom left", "Bottom centre", "Bottom right",
];

type Round = { target: number; keeper: number; goal: boolean };

/** The keeper covers the zone he dives to, and sometimes the one above or below. */
function takeShot(target: number): Round {
  const keeper = Math.floor(Math.random() * zones.length);
  const reach = keeper % 3 === target % 3 && Math.random() < 0.4;
  return { target, keeper, goal: !(keeper === target || reach) };
}

export function PenaltyGame() {
  const [rounds, setRounds] = useState<Round[]>([]);
  const [flying, setFlying] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const last = rounds.at(-1);
  const goals = rounds.filter((round) => round.goal).length;
  const finished = rounds.length === SHOTS && !flying;

  const shoot = (target: number) => {
    if (flying || rounds.length === SHOTS) return;
    const round = takeShot(target);
    setRounds((all) => [...all, round]);
    setFlying(true);
    timer.current = window.setTimeout(() => setFlying(false), 1100);
  };

  const message = finished
    ? `Full time: ${goals} of ${SHOTS} scored.`
    : !last
      ? "Pick a spot in the goal to shoot."
      : last.goal ? "Goal!" : "Saved!";

  return (
    <div className="fcb-game">
      <div className="fcb-goal" data-flying={flying} data-result={last ? (last.goal ? "goal" : "save") : "none"}>
        <div className="fcb-net">
          {zones.map((zone, i) => (
            <button
              key={zone}
              type="button"
              aria-label={`Shoot ${zone.toLowerCase()}`}
              aria-disabled={flying || finished}
              onClick={() => shoot(i)}
            />
          ))}
        </div>
        <svg
          className="fcb-keeper"
          viewBox="0 0 120 150"
          aria-hidden="true"
          data-column={flying && last ? last.keeper % 3 : 1}
          data-high={flying && last ? last.keeper < 3 : false}
        >
          <path d="M22 12 44 58M98 12 76 58" stroke="#edbb00" strokeWidth="15" strokeLinecap="round" />
          <circle cx="60" cy="30" r="16" fill="#c98f66" />
          <path d="M44 24a16 16 0 0 1 32 0l-4-3H48z" fill="#2b1a12" />
          <path d="M38 52h44l-4 48H42z" fill="#edbb00" />
          <path d="M42 98h36l3 22H63l-3-10-3 10H39z" fill="#0b1230" />
          <path d="M48 120v22M72 120v22" stroke="#edbb00" strokeWidth="11" strokeLinecap="round" />
          <circle cx="20" cy="10" r="9" fill="#fff" />
          <circle cx="100" cy="10" r="9" fill="#fff" />
        </svg>
        <svg
          className="fcb-ball"
          viewBox="0 0 40 40"
          aria-hidden="true"
          data-target={flying && last ? last.target : "spot"}
        >
          <circle cx="20" cy="20" r="18.5" fill="#fff" stroke="#0b1230" strokeWidth="2" />
          <path d="m20 12 7.6 5.5-2.9 9h-9.4l-2.9-9zM20 2v10M37 15l-9.400 2.500M31 35l-6.300-8.500M9 35l6.300-8.500M3 15l9.400 2.500" fill="#0b1230" stroke="#0b1230" strokeWidth="1.600" />
        </svg>
      </div>
      <div className="fcb-score">
        <p role="status">{message}</p>
        <ol aria-label={`${goals} goals from ${rounds.length} shots`}>
          {Array.from({ length: SHOTS }, (_, i) => (
            <li key={i} data-shot={rounds[i] ? (rounds[i].goal ? "goal" : "save") : "none"} />
          ))}
        </ol>
        {finished && (
          <button type="button" className="fcb-button" onClick={() => setRounds([])}>
            Play again
          </button>
        )}
      </div>
    </div>
  );
}
