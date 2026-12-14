import type { CSSProperties, ReactElement } from "react";
import {
  Check,
  Folder,
  Hash,
  Image as ImageIcon,
  Table,
  TextAlignStart,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@schemavaults/ui";

/**
 * Hero illustration: a schema drawn as a dashed outline (a directory of
 * records, each with a name, an age and a profile picture), with vault records
 * snapping into that outline on a loop. A third, empty slot waits for the next
 * record, so the picture reads as "the vault takes the shape of the schema".
 */

const KEYFRAMES_CSS: string = [
  "@keyframes sv-hero-snap{0%{opacity:0;transform:translateY(-28px) scale(.5)}7%{opacity:1;transform:none}74%{opacity:1;transform:none}82%,100%{opacity:0;transform:scale(.9)}}",
  "@keyframes sv-hero-fade{0%{opacity:0}7%{opacity:1}74%{opacity:1}82%,100%{opacity:0}}",
  "@keyframes sv-hero-pulse{0%,100%{opacity:.4}50%{opacity:1}}",
  ".sv-hero-snap{transform-box:fill-box;transform-origin:center;animation:sv-hero-snap 10s cubic-bezier(.2,.9,.3,1.25) infinite both}",
  ".sv-hero-fade{animation:sv-hero-fade 10s ease-out infinite both}",
  ".sv-hero-pulse{animation:sv-hero-pulse 2.4s ease-in-out infinite}",
  "@media (prefers-reduced-motion:reduce){.sv-hero-snap,.sv-hero-fade,.sv-hero-pulse{animation:none}}",
].join("\n");

interface SchemaField {
  type: string;
  Icon: LucideIcon;
}

/** The example schema's fields, in the order they hang off each record. */
const FIELDS: readonly SchemaField[] = [
  { type: "String", Icon: TextAlignStart },
  { type: "Integer", Icon: Hash },
  { type: "PNG", Icon: ImageIcon },
];

interface VaultRecord {
  key: string;
  values: readonly [string, string, string];
  /** Seconds into the loop at which this record snaps in. */
  delay: number;
  chipWidth: number;
}

const RECORDS: readonly VaultRecord[] = [
  {
    key: "ALEX",
    values: ['"Alex"', "34", "alex.png"],
    delay: 0.6,
    chipWidth: 48,
  },
  {
    key: "JAMES",
    values: ['"James"', "29", "james.png"],
    delay: 2,
    chipWidth: 56,
  },
];

/* Layout, in the SVG's own units (viewBox 540 x 346). */
const VIEWBOX_WIDTH = 540;
const VIEWBOX_HEIGHT = 346;
const ROOT = { x: 270, y: 36, r: 28 } as const;
const RECORD_Y = 164;
const RECORD_R = 26;
/** One column per record, plus a last, empty column for the next record. */
const RECORD_XS: readonly number[] = [90, 270, 450];
const NEXT_RECORD_X: number = RECORD_XS[RECORDS.length]!;
const NEXT_CHIP_X: number = (ROOT.x + NEXT_RECORD_X) / 2;
const LEAF_Y = 292;
const LEAF_R = 20;
const LEAF_SPREAD = 52;
const VALUE_LABEL_Y = 334;
/** Edge chips sit halfway between the root and the records. */
const CHIP_Y: number = (ROOT.y + ROOT.r + (RECORD_Y - RECORD_R)) / 2;

function leafXs(recordX: number): number[] {
  return FIELDS.map((_, i) => recordX + (i - 1) * LEAF_SPREAD);
}

function delayStyle(seconds: number): CSSProperties {
  return { animationDelay: `${seconds}s` };
}

interface NodeIconProps {
  Icon: LucideIcon;
  cx: number;
  cy: number;
  size: number;
  className?: string;
}

/** A lucide icon centred on (cx, cy), nested inside the illustration's SVG. */
function NodeIcon({
  Icon,
  cx,
  cy,
  size,
  className,
}: NodeIconProps): ReactElement {
  return (
    <Icon
      x={cx - size / 2}
      y={cy - size / 2}
      size={size}
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    />
  );
}

const GHOST_NODE_CLASSES =
  "fill-card stroke-slate-400 dark:stroke-slate-500" as const;

function GhostNode({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      strokeWidth={1.5}
      strokeDasharray="4 5"
      className={GHOST_NODE_CLASSES}
    />
  );
}

export interface SchemaShapeIllustrationProps {
  className?: string;
}

export function SchemaShapeIllustration({
  className,
}: SchemaShapeIllustrationProps): ReactElement {
  return (
    <div
      role="img"
      aria-label="A dashed schema outline: a directory of records, each with a name, an age and a profile picture. Records for Alex and James snap into the outline, and a third dashed slot waits for the next record."
      className={cn(
        "relative w-full max-w-[540px]",
        "rounded-2xl border bg-card p-4 sm:p-5",
        "shadow-2xl shadow-slate-900/10 dark:shadow-black/40",
        className,
      )}
      style={{
        backgroundImage:
          "radial-gradient(hsl(var(--border)) 1.2px, transparent 1.2px)",
        backgroundSize: "20px 20px",
      }}
    >
      <style href="sv-hero-schema-shape" precedence="default">
        {KEYFRAMES_CSS}
      </style>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-md border bg-muted px-2.5 py-1 font-mono text-xs text-foreground/80">
          schema: user-profiles
        </span>
        <span className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full border-[1.5px] border-dashed border-slate-400 dark:border-slate-500" />
            Schema
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-blue-600 dark:bg-blue-500" />
            Vault data
          </span>
        </span>
      </div>

      <svg
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        className="mt-6 h-auto w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        {/* The schema: every edge, drawn dashed. */}
        <g
          fill="none"
          strokeWidth={1.5}
          strokeDasharray="4 5"
          strokeLinecap="round"
          className="stroke-slate-400 dark:stroke-slate-600"
        >
          {RECORD_XS.map((rx) => (
            <line
              key={`root-${rx}`}
              x1={ROOT.x}
              y1={ROOT.y + ROOT.r}
              x2={rx}
              y2={RECORD_Y - RECORD_R}
            />
          ))}
          {RECORD_XS.flatMap((rx) =>
            leafXs(rx).map((lx) => (
              <line
                key={`leaf-${rx}-${lx}`}
                x1={rx}
                y1={RECORD_Y + RECORD_R}
                x2={lx}
                y2={LEAF_Y - LEAF_R}
              />
            )),
          )}
        </g>

        {/* The schema: every node, drawn dashed. */}
        <GhostNode cx={ROOT.x} cy={ROOT.y} r={ROOT.r} />
        {RECORDS.map((record, i) => (
          <GhostNode
            key={record.key}
            cx={RECORD_XS[i]!}
            cy={RECORD_Y}
            r={RECORD_R}
          />
        ))}
        {RECORDS.flatMap((record, i) =>
          leafXs(RECORD_XS[i]!).map((lx) => (
            <GhostNode key={`${record.key}-${lx}`} cx={lx} cy={LEAF_Y} r={LEAF_R} />
          )),
        )}

        {/* The empty slot for the next record, showing the field types. */}
        <g className="sv-hero-pulse">
          <circle
            cx={NEXT_RECORD_X}
            cy={RECORD_Y}
            r={RECORD_R}
            strokeWidth={1.5}
            strokeDasharray="4 5"
            className="fill-card stroke-slate-500 dark:stroke-slate-400"
          />
          <NodeIcon
            Icon={Table}
            cx={NEXT_RECORD_X}
            cy={RECORD_Y}
            size={20}
            className="text-slate-500 dark:text-slate-400"
          />
        </g>
        <g className="max-sm:hidden">
          <rect
            x={NEXT_CHIP_X - 26}
            y={CHIP_Y - 10}
            width={52}
            height={20}
            rx={4}
            strokeDasharray="3 3"
            className="fill-card stroke-slate-400 dark:stroke-slate-500"
          />
          <text
            x={NEXT_CHIP_X}
            y={CHIP_Y}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-muted-foreground font-mono text-[10px]"
          >
            + next
          </text>
        </g>
        {leafXs(NEXT_RECORD_X).map((lx, i) => {
          const field: SchemaField = FIELDS[i]!;
          return (
            <g key={`next-${field.type}`}>
              <GhostNode cx={lx} cy={LEAF_Y} r={LEAF_R} />
              <NodeIcon
                Icon={field.Icon}
                cx={lx}
                cy={LEAF_Y}
                size={16}
                className="text-slate-500 dark:text-slate-400"
              />
              <text
                x={lx}
                y={VALUE_LABEL_Y}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-muted-foreground font-mono text-[11px] max-sm:hidden"
              >
                {field.type}
              </text>
            </g>
          );
        })}

        {/* The vault: the root directory. */}
        <g className="sv-hero-snap">
          <circle
            cx={ROOT.x}
            cy={ROOT.y}
            r={ROOT.r + 1}
            className="fill-slate-900 dark:fill-slate-100"
          />
          <NodeIcon
            Icon={Folder}
            cx={ROOT.x}
            cy={ROOT.y}
            size={24}
            className="text-white dark:text-slate-900"
          />
        </g>

        {/* The vault: each record and its fields, snapping into the outline. */}
        {RECORDS.map((record, i) => {
          const rx: number = RECORD_XS[i]!;
          const chipX: number = (ROOT.x + rx) / 2;
          const leavesDelay: number = record.delay + 0.4;
          return (
            <g key={record.key}>
              <line
                x1={ROOT.x}
                y1={ROOT.y + ROOT.r}
                x2={rx}
                y2={RECORD_Y - RECORD_R}
                strokeWidth={2.5}
                strokeLinecap="round"
                className="sv-hero-fade stroke-blue-600 dark:stroke-blue-400"
                style={delayStyle(record.delay)}
              />
              <g className="sv-hero-fade" style={delayStyle(leavesDelay)}>
                {leafXs(rx).map((lx) => (
                  <line
                    key={lx}
                    x1={rx}
                    y1={RECORD_Y + RECORD_R}
                    x2={lx}
                    y2={LEAF_Y - LEAF_R}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    className="stroke-blue-600 dark:stroke-blue-400"
                  />
                ))}
              </g>
              <g className="sv-hero-snap" style={delayStyle(record.delay)}>
                <circle
                  cx={rx}
                  cy={RECORD_Y}
                  r={RECORD_R + 1}
                  className="fill-blue-600 dark:fill-blue-500"
                />
                <NodeIcon
                  Icon={Table}
                  cx={rx}
                  cy={RECORD_Y}
                  size={20}
                  className="text-white"
                />
              </g>
              <g
                className="sv-hero-fade max-sm:hidden"
                style={delayStyle(record.delay)}
              >
                <rect
                  x={chipX - record.chipWidth / 2}
                  y={CHIP_Y - 10}
                  width={record.chipWidth}
                  height={20}
                  rx={4}
                  className="fill-card stroke-blue-200 dark:stroke-blue-800"
                />
                <text
                  x={chipX}
                  y={CHIP_Y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-blue-700 font-mono text-[10px] dark:fill-blue-300"
                >
                  {record.key}
                </text>
              </g>
              {leafXs(rx).map((lx, j) => {
                const field: SchemaField = FIELDS[j]!;
                const delay: number = leavesDelay + j * 0.2;
                return (
                  <g key={lx}>
                    <g className="sv-hero-snap" style={delayStyle(delay)}>
                      <circle
                        cx={lx}
                        cy={LEAF_Y}
                        r={LEAF_R + 1}
                        className="fill-blue-100 dark:fill-blue-900"
                      />
                      <NodeIcon
                        Icon={field.Icon}
                        cx={lx}
                        cy={LEAF_Y}
                        size={16}
                        className="text-blue-700 dark:text-blue-200"
                      />
                    </g>
                    <text
                      x={lx}
                      y={VALUE_LABEL_Y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="sv-hero-fade fill-foreground font-mono text-[11px] max-sm:hidden"
                      style={delayStyle(delay)}
                    >
                      {record.values[j]}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      <div className="mt-5 flex items-center gap-2.5 rounded-lg border bg-background/80 px-3.5 py-3 font-mono text-xs text-foreground/80">
        <Check
          className="size-4 shrink-0 text-blue-600 dark:text-blue-400"
          strokeWidth={2.5}
          aria-hidden="true"
        />
        Every record matches user-profiles
      </div>
    </div>
  );
}

export default SchemaShapeIllustration;
