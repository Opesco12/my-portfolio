import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  motionValue,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";

import { defaultRoleId, roles, type Role } from "@/experience";
import { cn } from "@/lib/utils";
import { reveal } from "@/lib/motion";

// Geometry of the thread, in px, relative to the card grid.
const ROPE_Y = 24;
const ATTACH_SAG = 10;
// How much of a card's movement is passed up to the thread.
const ROPE_FOLLOW = 0.3;
// Idle breeze: degrees a card sways, px the thread drifts.
const BREEZE_ROTATE = 1.5;
const BREEZE_DRIFT = 2;
// Most a card can tilt, in degrees.
const MAX_TILT = 14;

type Point = { x: number; y: number };

type CardMotion = {
  ropeX: MotionValue<number>;
  ropeY: MotionValue<number>;
  breeze: MotionValue<number>;
};

// Smooth curve through every point (Catmull-Rom converted to cubic Béziers),
// so the strings always meet the thread exactly where they attach.
const curveThrough = (points: Point[]) => {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
};

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

const useMediaQuery = (query: string) =>
  useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );

type CardProps = {
  role: Role;
  index: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
  isSelected: boolean;
  isHanging: boolean;
  canDrag: boolean;
  isBreezy: boolean;
  onRegister: (index: number, state: CardMotion) => void;
  onSelect: () => void;
};

const RoleCard = ({
  role,
  index,
  x,
  y,
  isSelected,
  isHanging,
  canDrag,
  isBreezy,
  onRegister,
  onSelect,
}: CardProps) => {
  const wasDragged = useRef(false);

  // A slow back-and-forth between -1 and 1, offset per card so they
  // don't sway in step.
  const breeze = useMotionValue(0);
  useEffect(() => {
    if (!isBreezy) {
      animate(breeze, 0, { duration: 0.6 });
      return;
    }
    const controls = animate(breeze, [-1, 1], {
      duration: 3.2 + index * 0.7,
      delay: index * 0.5,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "mirror",
    });
    return () => controls.stop();
  }, [breeze, index, isBreezy]);

  // Tilt from where the card is and how fast it is moving, then run it
  // through a loose spring so it swings past and wobbles back to rest.
  const velocityX = useVelocity(x);
  const tiltTarget = useTransform(
    [x, velocityX, breeze],
    ([px, vx, b]: number[]) =>
      clamp(-px / 18 - vx / 90, MAX_TILT) + b * BREEZE_ROTATE,
  );
  const rotate = useSpring(tiltTarget, { stiffness: 170, damping: 9 });

  // The thread trails the card on a spring of its own.
  const ropeX = useSpring(x, { stiffness: 160, damping: 11 });
  const ropeY = useSpring(y, { stiffness: 160, damping: 11 });

  useLayoutEffect(() => {
    onRegister(index, { ropeX, ropeY, breeze });
  }, [breeze, index, onRegister, ropeX, ropeY]);

  return (
    <motion.button
      type="button"
      aria-pressed={isSelected}
      aria-controls="experience-panel"
      onPointerDown={() => {
        wasDragged.current = false;
      }}
      onClick={() => {
        if (wasDragged.current) return;
        onSelect();
      }}
      drag={canDrag}
      dragSnapToOrigin
      dragConstraints={{ left: -120, right: 120, top: -40, bottom: 80 }}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
      onDragStart={() => {
        wasDragged.current = true;
      }}
      whileTap={canDrag ? { scale: 0.98 } : undefined}
      style={
        isHanging ? { x, y, rotate, transformOrigin: "50% 0%" } : undefined
      }
      className={cn(
        "relative flex h-full w-full flex-col rounded-md border bg-navy p-6 text-left transition-colors duration-200",
        canDrag && "cursor-grab active:cursor-grabbing",
        isSelected ? "border-white" : "border-line-night hover:border-mist",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute -top-1.5 left-1/2 hidden h-3 w-8 -translate-x-1/2 rounded-sm border border-mist bg-night md:block"
      />
      <span className="text-sm text-mist">{role.period}</span>
      <span className="mt-3 font-display text-2xl font-medium leading-snug text-white">
        {role.role}
      </span>
      <span className="text-base text-mist">{role.company}</span>
      <span className="mt-4 text-base leading-relaxed text-mist">
        {role.summary}
      </span>
      <span className="mt-auto pt-6 text-sm text-white">
        {isSelected ? "Showing below" : `${role.highlights.length} highlights`}
      </span>
    </motion.button>
  );
};

const Experience = () => {
  const [selectedId, setSelectedId] = useState(defaultRoleId);

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef);
  const prefersReducedMotion = useReducedMotion();
  const isWide = useMediaQuery("(min-width: 768px)");
  const hasFinePointer = useMediaQuery("(pointer: fine)");

  const isHanging = isWide && !prefersReducedMotion;
  const canDrag = isHanging && hasFinePointer;
  const isBreezy = isHanging && isInView;

  // Where each card has been dragged to. The cards spring back to 0.
  const offsets = useMemo(
    () => roles.map(() => ({ x: motionValue(0), y: motionValue(0) })),
    [],
  );
  const cardMotion = useRef<CardMotion[]>([]);

  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ropeRef = useRef<SVGPathElement>(null);
  const stringRefs = useRef<(SVGLineElement | null)[]>([]);

  // Draw straight onto the SVG elements so motion never re-renders React.
  const drawThread = useCallback(() => {
    const grid = gridRef.current;
    const rope = ropeRef.current;
    if (!grid || !rope) return;

    const attachPoints: Point[] = [];

    cardRefs.current.forEach((card, index) => {
      const line = stringRefs.current[index];
      const state = cardMotion.current[index];
      if (!card || !line || !state) return;

      const centerX = card.offsetLeft + card.offsetWidth / 2;
      const breeze = state.breeze.get();

      const attach = {
        x: centerX + state.ropeX.get() * ROPE_FOLLOW + breeze * BREEZE_DRIFT,
        y:
          ROPE_Y +
          ATTACH_SAG +
          state.ropeY.get() * ROPE_FOLLOW +
          Math.abs(breeze) * BREEZE_DRIFT,
      };
      attachPoints.push(attach);

      line.setAttribute("x1", String(attach.x));
      line.setAttribute("y1", String(attach.y));
      line.setAttribute("x2", String(centerX + offsets[index].x.get()));
      line.setAttribute("y2", String(card.offsetTop + offsets[index].y.get()));
    });

    const start = { x: 0, y: ROPE_Y };
    const end = { x: grid.offsetWidth, y: ROPE_Y };
    rope.setAttribute("d", curveThrough([start, ...attachPoints, end]));
  }, [offsets]);

  // Several values change each frame; redraw once per frame at most.
  const frameRequest = useRef(0);
  const scheduleDraw = useCallback(() => {
    if (frameRequest.current) return;
    frameRequest.current = requestAnimationFrame(() => {
      frameRequest.current = 0;
      drawThread();
    });
  }, [drawThread]);

  const registerCard = useCallback((index: number, state: CardMotion) => {
    cardMotion.current[index] = state;
  }, []);

  useLayoutEffect(() => {
    drawThread();

    const watched = [
      ...offsets.flatMap(({ x, y }) => [x, y]),
      ...cardMotion.current.flatMap(({ ropeX, ropeY, breeze }) => [
        ropeX,
        ropeY,
        breeze,
      ]),
    ];
    const unsubscribers = watched.map((value) =>
      value.on("change", scheduleDraw),
    );

    const observer = new ResizeObserver(scheduleDraw);
    if (gridRef.current) observer.observe(gridRef.current);

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
      observer.disconnect();
      cancelAnimationFrame(frameRequest.current);
      frameRequest.current = 0;
    };
  }, [drawThread, offsets, scheduleDraw]);

  const selectedRole = roles.find((role) => role.id === selectedId) ?? roles[0];

  return (
    <section
      ref={sectionRef}
      id="experience"
      data-surface="dark"
      className="scroll-mt-[84px] bg-night px-5 py-16 text-white sm:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <motion.h2
            {...reveal()}
            className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl md:text-5xl"
          >
            Where I’ve worked.
          </motion.h2>
          <motion.p
            {...reveal(0.08)}
            className="mt-4 max-w-[65ch] text-lg leading-relaxed text-mist"
          >
            Select a role to read what I did there.
          </motion.p>
        </div>

        <motion.div
          ref={gridRef}
          {...reveal(0.12)}
          className="relative mt-12 grid gap-6 md:grid-cols-3 md:gap-8 md:pt-20"
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible md:block"
          >
            <circle cx={0} cy={ROPE_Y} r={4} className="fill-mist" />
            <path
              ref={ropeRef}
              fill="none"
              strokeWidth={1.5}
              className="stroke-mist"
            />
            {roles.map((role, index) => (
              <line
                key={role.id}
                ref={(element) => {
                  stringRefs.current[index] = element;
                }}
                strokeWidth={1.5}
                className="stroke-mist"
              />
            ))}
          </svg>

          {roles.map((role, index) => (
            <div
              key={role.id}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
            >
              <RoleCard
                role={role}
                index={index}
                x={offsets[index].x}
                y={offsets[index].y}
                isSelected={role.id === selectedId}
                isHanging={isHanging}
                canDrag={canDrag}
                isBreezy={isBreezy}
                onRegister={registerCard}
                onSelect={() => setSelectedId(role.id)}
              />
            </div>
          ))}
        </motion.div>

        <motion.div
          {...reveal(0.16)}
          id="experience-panel"
          aria-live="polite"
          className="mt-12 border-t border-line-night pt-10 md:mt-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRole.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16"
            >
              <div>
                <h3 className="font-display text-3xl font-medium leading-snug text-white">
                  {selectedRole.role}
                </h3>
                <p className="mt-1 text-lg text-mist">{selectedRole.company}</p>
                <p className="mt-3 text-base text-mist">
                  {selectedRole.period}
                  {selectedRole.note && <span>, {selectedRole.note}</span>}
                </p>
              </div>
              <ul className="divide-y divide-line-night border-y border-line-night">
                {selectedRole.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="py-4 text-lg leading-relaxed text-white"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
