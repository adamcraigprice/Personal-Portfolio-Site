"use client";

import * as React from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import { Chip } from "@/components/projects/chip";
import { Button } from "@/components/ui/button";

/**
 * An interactive sketch of what RepRight does: a pose skeleton moving through a
 * squat, with form checks scored at the bottom of the rep.
 *
 * The skeleton is drawn from joint angles, not recorded from a person. The
 * thresholds and the coaching cues are the ones in the app's own squat checks.
 * The app also checks knee tracking and left-right symmetry, which can't be
 * seen from the side, so they aren't drawn here.
 */

/* ----------------------------------------------------------------- squat */

/** Joint angles at the bottom of the rep, in degrees from vertical. */
type Rep = {
  id: string;
  label: string;
  shin: number;
  thigh: number;
  torso: number;
  /** How far the heels come off the floor, in drawing units. */
  heel: number;
};

const reps: Rep[] = [
  { id: "clean", label: "Clean rep", shin: 30, thigh: 92, torso: 36, heel: 0 },
  { id: "shallow", label: "Too shallow", shin: 13, thigh: 26, torso: 14, heel: 0 },
  { id: "lean", label: "Leaning", shin: 22, thigh: 88, torso: 58, heel: 0 },
  { id: "heels", label: "Heels up", shin: 44, thigh: 90, torso: 38, heel: 12 },
];

const SHIN = 66;
const THIGH = 66;
const TORSO = 84;
const FLOOR = 286;
const REP_SECONDS = 3.4;

type Point = { x: number; y: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

/** The point `length` above `from`, tilted forward (right) by `deg`. */
const above = (from: Point, length: number, deg: number): Point => ({
  x: from.x + length * Math.sin(rad(deg)),
  y: from.y - length * Math.cos(rad(deg)),
});

/** Skeleton at `depth`: 0 is standing, 1 is the bottom of the rep. */
function pose(rep: Rep, depth: number) {
  const toe: Point = { x: 232, y: FLOOR - 3 };
  const heel: Point = { x: 196, y: FLOOR - 3 - rep.heel * depth };
  const ankle: Point = { x: 202, y: FLOOR - 14 - rep.heel * depth };
  const knee = above(ankle, SHIN, rep.shin * depth);
  const hip = above(knee, THIGH, -rep.thigh * depth);
  const shoulder = above(hip, TORSO, rep.torso * depth);
  const head = above(shoulder, 27, rep.torso * depth * 0.6);
  // Arms hang at the top and reach forward for balance on the way down.
  const elbow = above(shoulder, 36, 180 - 85 * depth);
  const wrist = above(elbow, 32, 180 - 95 * depth);
  return { toe, heel, ankle, knee, hip, shoulder, head, elbow, wrist };
}

/* ---------------------------------------------------------------- checks */

type Status = "OK" | "Watch" | "Flag";

/** Watch and flag limits, as fractions of body height or degrees. */
const DEPTH_WATCH = 0.07;
const DEPTH_FLAG = DEPTH_WATCH * 0.7;
const TORSO_WATCH = 45;
const TORSO_FLAG = TORSO_WATCH * 1.2;
const HEEL_WATCH = 0.02;
const HEEL_FLAG = HEEL_WATCH * 2;

function measure(rep: Rep, depth: number) {
  const top = pose(rep, 0);
  const now = pose(rep, depth);
  const bodyHeight = now.ankle.y - now.shoulder.y;
  return {
    drop: Math.max(0, (now.hip.y - top.hip.y) / bodyHeight),
    torso: rep.torso * depth,
    heel: (rep.heel * depth) / bodyHeight,
    knee: 180 - (rep.shin + rep.thigh) * depth,
  };
}

/** Scored at the bottom of the rep, the way the app scores one. */
function score(rep: Rep) {
  const { drop, torso, heel } = measure(rep, 1);
  const over = (value: number, watch: number, flag: number): Status =>
    value > flag ? "Flag" : value > watch ? "Watch" : "OK";
  return {
    depth: (drop < DEPTH_FLAG ? "Flag" : drop < DEPTH_WATCH ? "Watch" : "OK") as Status,
    torso: over(torso, TORSO_WATCH, TORSO_FLAG),
    heels: over(heel, HEEL_WATCH, HEEL_FLAG),
  };
}

const cues = {
  depth: "Aim for hip crease below knee; control depth.",
  torso: "Brace core; keep chest proud; avoid excess forward lean.",
  heels: "Keep weight mid-foot to heel; avoid rising onto toes.",
};

/* ----------------------------------------------------------------- stage */

export function PoseStage({ note }: { note: string }) {
  const [repIndex, setRepIndex] = React.useState(0);
  const [depth, setDepth] = React.useState(0.7);
  // Starts paused so the server markup and the reduced-motion view agree.
  const [playing, setPlaying] = React.useState(false);
  const depthRef = React.useRef(depth);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.3 });

  React.useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const moveTo = (next: number) => {
    depthRef.current = next;
    setDepth(next);
  };

  // A hidden panel never counts as in view, so the loop also stops when
  // another project is open.
  React.useEffect(() => {
    if (!playing || !inView) return;
    // Pick up from wherever the slider was left.
    const offset = Math.acos(1 - 2 * depthRef.current) / (2 * Math.PI);
    let start: number | null = null;
    let frame = 0;
    const tick = (time: number) => {
      start ??= time;
      const turns = offset + (time - start) / 1000 / REP_SECONDS;
      depthRef.current = (1 - Math.cos(turns * 2 * Math.PI)) / 2;
      setDepth(depthRef.current);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [playing, inView]);

  const rep = reps[repIndex];
  const live = measure(rep, depth);
  const verdict = score(rep);
  const flagged = (Object.keys(cues) as (keyof typeof cues)[]).filter(
    (key) => verdict[key] !== "OK",
  );
  const percent = Math.round(depth * 100);

  const checks = [
    { label: "Depth", value: `${Math.round(live.drop * 100)}% drop`, status: verdict.depth },
    { label: "Torso", value: `${Math.round(live.torso)}° lean`, status: verdict.torso },
    { label: "Heels", value: `${Math.round(live.heel * 100)}% lift`, status: verdict.heels },
  ];

  return (
    <div ref={stageRef}>
      <Skeleton rep={rep} depth={depth} knee={live.knee} verdict={verdict} />

      <div className="mt-3 flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          aria-label={playing ? "Pause the rep" : "Play the rep"}
          onClick={() => setPlaying((value) => !value)}
          className="shrink-0"
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4" aria-hidden="true" />
          )}
        </Button>
        <input
          type="range"
          min={0}
          max={100}
          value={percent}
          aria-label="Move through the rep"
          aria-valuetext={`${percent}% of the way down`}
          onChange={(event) => {
            setPlaying(false);
            moveTo(Number(event.target.value) / 100);
          }}
          className="h-10 w-full min-w-0 cursor-pointer accent-accent"
        />
      </div>

      <div role="group" aria-label="Pick a rep" className="mt-3 flex flex-wrap gap-2">
        {reps.map((item, index) => (
          <Chip
            key={item.id}
            pressed={index === repIndex}
            onClick={() => setRepIndex(index)}
          >
            {item.label}
          </Chip>
        ))}
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2">
        {checks.map((check) => (
          <div
            key={check.label}
            className={cn(
              "rounded-lg border bg-card/50 px-3 py-2.5 transition-colors duration-200",
              check.status === "OK" ? "border-border/70" : "border-amber-500/50",
            )}
          >
            <dt className="flex flex-wrap items-center justify-between gap-x-2 text-xs text-muted-foreground">
              {check.label}
              <span
                className={cn(
                  "font-mono",
                  check.status === "OK"
                    ? "text-accent"
                    : "text-amber-700 dark:text-amber-400",
                )}
              >
                {check.status}
              </span>
            </dt>
            <dd className="mt-1 font-mono text-xs tabular-nums sm:text-sm">
              {check.value}
            </dd>
          </div>
        ))}
      </dl>

      <p
        aria-live="polite"
        className="mt-4 min-h-[3rem] text-sm leading-relaxed text-foreground/90"
      >
        {flagged.length > 0
          ? flagged.map((key) => cues[key]).join(" ")
          : "All three checks pass, so there's nothing to fix on this one."}
      </p>
      <p className="mt-2 font-mono text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

function Skeleton({
  rep,
  depth,
  knee,
  verdict,
}: {
  rep: Rep;
  depth: number;
  knee: number;
  verdict: ReturnType<typeof score>;
}) {
  const p = pose(rep, depth);
  const line = (...points: Point[]) =>
    points.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

  const accent = "stroke-accent";
  const warn = "stroke-amber-500";
  const limbs = [
    { id: "arm", points: line(p.shoulder, p.elbow, p.wrist), color: "stroke-accent-alt" },
    { id: "torso", points: line(p.hip, p.shoulder), color: verdict.torso === "OK" ? accent : warn },
    { id: "thigh", points: line(p.knee, p.hip), color: verdict.depth === "OK" ? accent : warn },
    { id: "shin", points: line(p.ankle, p.knee), color: accent },
    { id: "foot", points: line(p.ankle, p.heel, p.toe, p.ankle), color: verdict.heels === "OK" ? accent : warn },
  ];
  const joints = [p.shoulder, p.elbow, p.wrist, p.hip, p.knee, p.ankle, p.toe];

  return (
    <svg
      viewBox="40 12 340 288"
      role="img"
      aria-label={`Side view of a pose skeleton squatting: ${rep.label.toLowerCase()}.`}
      className="block max-h-[360px] w-full rounded-lg border border-border bg-card/60"
    >
      <defs>
        <pattern id="pose-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" className="fill-none stroke-foreground/[0.06]" />
        </pattern>
      </defs>
      <rect x="-200" y="0" width="900" height="320" fill="url(#pose-grid)" />
      <line x1="-200" x2="700" y1={FLOOR} y2={FLOOR} className="stroke-border" strokeWidth="2" />

      {/* Knee height: the hips have to pass it for a full-depth squat. */}
      <line
        x1="90"
        x2="330"
        y1={p.knee.y}
        y2={p.knee.y}
        className="stroke-muted-foreground/50"
        strokeDasharray="3 5"
      />

      {limbs.map((limb) => (
        <polyline
          key={limb.id}
          points={limb.points}
          className={cn("fill-none", limb.color)}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      <circle
        cx={p.head.x}
        cy={p.head.y}
        r="13"
        className="fill-card stroke-accent"
        strokeWidth="4"
      />
      {joints.map((joint, index) => (
        <circle
          key={index}
          cx={joint.x}
          cy={joint.y}
          r="4.5"
          className="fill-background stroke-foreground"
          strokeWidth="2"
        />
      ))}

      <text
        x={p.knee.x + 16}
        y={p.knee.y - 10}
        className="fill-foreground font-mono text-[12px] tabular-nums"
      >
        {`knee ${Math.round(knee)}°`}
      </text>
    </svg>
  );
}
