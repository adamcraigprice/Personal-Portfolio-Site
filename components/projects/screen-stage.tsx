"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ProjectScreen } from "@/lib/data";
import { Chip } from "@/components/projects/chip";
import { Button } from "@/components/ui/button";

const EASE = [0.16, 1, 0.3, 1] as const;
/** Sideways travel, in px, before a touch counts as a swipe. */
const SWIPE_DISTANCE = 40;

type StageProps = {
  screens: ProjectScreen[];
  index: number;
  onSelect: (index: number) => void;
  onEnlarge: () => void;
};

/**
 * Screenshots of a project with buttons to move between them. Swiping works
 * too, and tapping the current screen opens it larger.
 */
export function ScreenStage({
  kind,
  name,
  note,
  screens,
}: {
  kind: "browser" | "phone";
  name: string;
  note: string;
  screens: ProjectScreen[];
}) {
  const [index, setIndex] = React.useState(0);
  const [enlarged, setEnlarged] = React.useState(false);
  const touch = React.useRef({ x: 0, y: 0, swiped: false });
  const screen = screens[index];

  const onTouchStart = (event: React.TouchEvent) => {
    const { clientX, clientY } = event.touches[0];
    touch.current = { x: clientX, y: clientY, swiped: false };
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touch.current.x;
    const dy = clientY - touch.current.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy)) return;
    touch.current.swiped = true;
    const step = dx < 0 ? 1 : -1;
    setIndex((current) => (current + step + screens.length) % screens.length);
  };

  // A swipe that ends on a button shouldn't also press it.
  const onClickCapture = (event: React.MouseEvent) => {
    if (!touch.current.swiped) return;
    touch.current.swiped = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const stageProps = {
    screens,
    index,
    onSelect: setIndex,
    onEnlarge: () => setEnlarged(true),
  };

  return (
    <div>
      <div
        className="touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClickCapture={onClickCapture}
      >
        {kind === "browser" ? (
          <BrowserWindow name={name} {...stageProps} />
        ) : (
          <PhoneFan {...stageProps} />
        )}
      </div>

      <div
        role="group"
        aria-label={`${name} screens`}
        className="mt-4 flex flex-wrap gap-2"
      >
        {screens.map((item, i) => (
          <Chip key={item.id} pressed={i === index} onClick={() => setIndex(i)}>
            {item.label}
          </Chip>
        ))}
      </div>

      <p
        aria-live="polite"
        className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-foreground/90 sm:min-h-[3rem]"
      >
        {screen.caption}
      </p>
      <p className="mt-2 font-mono text-xs text-muted-foreground">{note}</p>

      {enlarged ? (
        <ScreenDialog
          kind={kind}
          name={name}
          screen={screen}
          onClose={() => setEnlarged(false)}
        />
      ) : null}
    </div>
  );
}

/** Dark and light shots both render; CSS shows the one that fits the theme. */
function ScreenImage({
  screen,
  sizes,
  className,
}: {
  screen: ProjectScreen;
  sizes: string;
  className?: string;
}) {
  const shared = {
    width: screen.width,
    height: screen.height,
    sizes,
    quality: 90,
    draggable: false,
  };

  return (
    <>
      <Image
        {...shared}
        src={screen.light}
        alt={screen.alt}
        className={cn(screen.dark ? "dark:hidden" : "dark:brightness-90", className)}
      />
      {screen.dark ? (
        <Image
          {...shared}
          src={screen.dark}
          alt={screen.alt}
          className={cn("hidden dark:block", className)}
        />
      ) : null}
    </>
  );
}

function BrowserWindow({
  name,
  screens,
  index,
  onEnlarge,
}: StageProps & { name: string }) {
  const prefersReducedMotion = useReducedMotion();
  const screen = screens[index];

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-lg shadow-accent/10">
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-border px-3 py-2.5"
      >
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        <span className="h-2 w-2 rounded-full bg-accent/60" />
        <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
          {`${name.toLowerCase()} / ${screen.label.toLowerCase()}`}
        </span>
        <Maximize2 className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
      </div>

      <button
        type="button"
        onClick={onEnlarge}
        aria-label={`Enlarge the ${screen.label} screen`}
        className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-muted focus-visible:ring-inset focus-visible:ring-offset-0 sm:aspect-[16/10]"
      >
        <AnimatePresence initial={false}>
          <motion.span
            key={screen.id}
            className="absolute inset-0 block"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EASE }}
          >
            {/* Phones zoom past the app's sidebar so the text stays readable. */}
            <ScreenImage
              screen={screen}
              sizes="(min-width: 1024px) 600px, (min-width: 640px) 90vw, 150vw"
              className="h-auto w-full origin-[48%_0%] scale-[1.6] sm:scale-100"
            />
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

function PhoneFan({ screens, index, onSelect, onEnlarge }: StageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative h-[420px] overflow-hidden sm:h-[490px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(closest-side,hsl(var(--accent)/0.22),transparent)]"
      />
      {screens.map((screen, i) => {
        // Wrap around, so there's a phone on both sides of the first and last.
        const half = Math.floor(screens.length / 2);
        const offset = ((i - index + half + screens.length) % screens.length) - half;
        const distance = Math.abs(offset);
        const current = offset === 0;
        return (
          <motion.button
            key={screen.id}
            type="button"
            // The neighbours are a shortcut for pointers; the buttons below
            // the stage do the same job for keyboards and screen readers.
            tabIndex={current ? 0 : -1}
            aria-hidden={!current}
            aria-label={`Enlarge the ${screen.label} screen`}
            onClick={() => (current ? onEnlarge() : onSelect(i))}
            initial={false}
            animate={{
              x: `${offset * 64}%`,
              rotate: offset * 5,
              scale: 1 - distance * 0.13,
              opacity: distance > 1 ? 0 : 1 - distance * 0.55,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 260, damping: 30 }
            }
            style={{
              zIndex: screens.length - distance,
              pointerEvents: distance > 1 ? "none" : "auto",
            }}
            className={cn(
              "absolute left-1/2 top-2 -ml-[98px] w-[196px] overflow-hidden rounded-[1.75rem] border-4 border-neutral-800 bg-neutral-800 shadow-xl sm:-ml-[115px] sm:w-[230px] dark:border-neutral-700",
              current ? "cursor-zoom-in" : "cursor-pointer",
            )}
          >
            <ScreenImage
              screen={screen}
              sizes="230px"
              className="h-auto w-full rounded-[1.5rem]"
            />
          </motion.button>
        );
      })}
    </div>
  );
}

/** Native dialog, so Escape, focus and the backdrop are the browser's job. */
function ScreenDialog({
  kind,
  name,
  screen,
  onClose,
}: {
  kind: "browser" | "phone";
  name: string;
  screen: ProjectScreen;
  onClose: () => void;
}) {
  const ref = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={`${name}: ${screen.label}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
      className={cn(
        "m-auto max-h-[90dvh] overflow-hidden rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl",
        "backdrop:bg-background/80 backdrop:backdrop-blur-sm open:flex open:flex-col",
        kind === "browser" ? "w-[94vw] max-w-6xl" : "w-[min(94vw,26rem)]",
      )}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border py-2 pl-5 pr-2">
        <p className="truncate font-mono text-xs text-muted-foreground">
          {`${name.toLowerCase()} / ${screen.label.toLowerCase()}`}
        </p>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label={`${screen.label} screen, scrollable`}
        className="min-h-0 overflow-auto overscroll-contain focus-visible:ring-inset focus-visible:ring-offset-0"
      >
        <ScreenImage
          screen={screen}
          sizes={kind === "browser" ? "(min-width: 1200px) 1152px, 900px" : "416px"}
          className={cn(
            "h-auto w-full",
            // Wide screens stay readable on a phone by scrolling sideways.
            kind === "browser" && "min-w-[56rem]",
          )}
        />
      </div>
    </dialog>
  );
}
