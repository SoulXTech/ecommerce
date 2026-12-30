export interface PackagingBaseProps {
  className?: string;
  backLabel?: boolean;
  ingredients?: string;
  allergens?: string;
  brewRatio?: string;
  batchNote?: string;
}

export interface LabeledPackagingProps extends PackagingBaseProps {
  packColor?: string;
  labelTop: string;
  labelBottom: string;
}

export interface CoffeeBagSvgProps extends LabeledPackagingProps {
  withBeans?: boolean;
}

const INK = "#3B2A33";
const MILK = "#F7F3F8";
const BEAN = "#7A5244";
const COCOA_DRIP = "#6E4A40";
const PISTACHIO = "#C9D6A3";
const APRICOT = "#F2B28C";
const LILAC = "#C8B6DE";
const SKY = "#B8D4E3";
const BUTTER = "#F3D98B";

const FONT_HAND = "var(--font-caveat), Caveat, cursive";
const FONT_BODY = "var(--font-karla), Karla, sans-serif";

/**
 * Deterministic word-wrapper for crisp multi-line SVG back-of-pack labels.
 */
function wrapSvgText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (lines.length === maxLines) {
        return lines;
      }
      current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  } else if (current && lines.length === maxLines) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length >= maxChars ? `${last.slice(0, maxChars - 1)}…` : `${last}…`;
  }

  return lines;
}

interface BackLabelCardProps {
  x: number;
  y: number;
  width: number;
  height: number;
  rx?: number;
  title?: string;
  ingredients: string;
  allergens: string;
  brewRatio: string;
  batchNote: string;
  compact?: boolean;
}

function BackLabelCard({
  x,
  y,
  width,
  height,
  rx = 10,
  title = "Ingredients",
  ingredients,
  allergens,
  brewRatio,
  batchNote,
  compact = false,
}: BackLabelCardProps) {
  const padX = compact ? 7 : 11;
  const textX = x + padX;
  const centerX = x + width / 2;
  const headingSize = compact ? 5.8 : 6.8;
  const bodySize = compact ? 5.4 : 6.3;
  const lineH = compact ? 6.8 : 8.1;
  const sectionGap = compact ? 5.5 : 7;
  const maxChars = compact
    ? Math.max(12, Math.floor((width - padX * 2) / 3.05))
    : Math.max(16, Math.floor((width - padX * 2) / 3.45));

  const ingredientLines = wrapSvgText(ingredients, maxChars, 3);
  const allergenLines = wrapSvgText(allergens, maxChars, 2);
  const ratioLines = wrapSvgText(brewRatio, maxChars, 2);

  const ingHeadY = y + (compact ? 14 : 16);
  const ingStartY = ingHeadY + (compact ? 7.5 : 8.5);
  const algHeadY = ingStartY + (ingredientLines.length - 1) * lineH + sectionGap + headingSize;
  const algStartY = algHeadY + (compact ? 7.5 : 8.5);
  const ratioHeadY = algStartY + (allergenLines.length - 1) * lineH + sectionGap + headingSize;
  const ratioStartY = ratioHeadY + (compact ? 7.5 : 8.5);

  const footerY = y + height - (compact ? 8 : 10);
  const dividerY = footerY - (compact ? 11.5 : 13.5);

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={rx}
        fill={MILK}
        stroke={INK}
        strokeWidth={1.25}
      />
      <line
        x1={x + padX}
        y1={y + (compact ? 6 : 7.5)}
        x2={x + width - padX}
        y2={y + (compact ? 6 : 7.5)}
        stroke={INK}
        strokeWidth={0.75}
        strokeDasharray="3 3"
        opacity={0.45}
      />
      <text
        x={textX}
        y={ingHeadY}
        fontFamily={FONT_BODY}
        fontSize={headingSize}
        fill={INK}
        letterSpacing="0.08em"
        opacity={0.7}
      >
        {title.toUpperCase()}
      </text>
      {ingredientLines.map((line, i) => (
        <text
          key={`ing-${i}`}
          x={textX}
          y={ingStartY + i * lineH}
          fontFamily={FONT_BODY}
          fontSize={bodySize}
          fill={INK}
        >
          {line}
        </text>
      ))}

      <text
        x={textX}
        y={algHeadY}
        fontFamily={FONT_BODY}
        fontSize={headingSize}
        fill={INK}
        letterSpacing="0.08em"
        opacity={0.7}
      >
        ALLERGENS
      </text>
      {allergenLines.map((line, i) => (
        <text
          key={`alg-${i}`}
          x={textX}
          y={algStartY + i * lineH}
          fontFamily={FONT_BODY}
          fontSize={bodySize}
          fill={INK}
        >
          {line}
        </text>
      ))}

      <text
        x={textX}
        y={ratioHeadY}
        fontFamily={FONT_BODY}
        fontSize={headingSize}
        fill={INK}
        letterSpacing="0.08em"
        opacity={0.7}
      >
        BREW RATIO
      </text>
      {ratioLines.map((line, i) => (
        <text
          key={`rat-${i}`}
          x={textX}
          y={ratioStartY + i * lineH}
          fontFamily={FONT_BODY}
          fontSize={bodySize}
          fill={INK}
        >
          {line}
        </text>
      ))}

      <line
        x1={x + padX}
        y1={dividerY}
        x2={x + width - padX}
        y2={dividerY}
        stroke={INK}
        strokeWidth={0.75}
        opacity={0.25}
      />
      <text
        x={centerX}
        y={footerY}
        textAnchor="middle"
        fontFamily={FONT_HAND}
        fontSize={compact ? 9.5 : 12}
        fill={INK}
      >
        {batchNote}
      </text>
    </g>
  );
}

export function CoffeeBagSvg({
  packColor = APRICOT,
  labelTop,
  labelBottom,
  withBeans = false,
  backLabel = false,
  ingredients = "100% single-origin roasted arabica coffee.",
  allergens = "Naturally allergen-free.",
  brewRatio = "15 g : 250 ml · 93°C",
  batchNote = "Small batch · E&D",
  className = "",
}: CoffeeBagSvgProps) {
  return (
    <svg
      viewBox="0 0 200 280"
      aria-hidden="true"
      className={`max-w-full ${className}`}
    >
      <path d="M36 40h128l18 218q-82 26-164 0z" fill={packColor} />
      <path d="M36 40l10-30h108l10 30z" fill={INK} />
      <path d="M46 50l-12 204 26 7 4-211z" fill="#FFFFFF" opacity={0.35} />
      {backLabel ? (
        <BackLabelCard
          x={44}
          y={66}
          width={112}
          height={176}
          rx={12}
          ingredients={ingredients}
          allergens={allergens}
          brewRatio={brewRatio}
          batchNote={batchNote}
        />
      ) : (
        <>
          <ellipse cx={100} cy={142} rx={58} ry={62} fill={MILK} />
          <text
            x={100}
            y={132}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={30}
            fill={INK}
          >
            {labelTop}
          </text>
          <text
            x={100}
            y={162}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={30}
            fill={INK}
          >
            {labelBottom}
          </text>
        </>
      )}
      {withBeans && (
        <>
          <g transform="translate(22 250) rotate(-35)">
            <ellipse rx={17} ry={24} fill={BEAN} />
            <path d="M0-22q-12 22 0 44" fill="none" stroke={MILK} strokeWidth={3} />
          </g>
          <g transform="translate(52 268) rotate(50)">
            <ellipse rx={17} ry={24} fill={BEAN} />
            <path d="M0-22q-12 22 0 44" fill="none" stroke={MILK} strokeWidth={3} />
          </g>
          <g transform="translate(182 238) rotate(25)">
            <ellipse rx={17} ry={24} fill={BEAN} />
            <path d="M0-22q-12 22 0 44" fill="none" stroke={MILK} strokeWidth={3} />
          </g>
        </>
      )}
    </svg>
  );
}

export function JarSvg({
  packColor = BUTTER,
  labelTop,
  labelBottom,
  backLabel = false,
  ingredients = "100% freeze-dried arabica soluble coffee.",
  allergens = "Naturally allergen-free.",
  brewRatio = "1 tsp : 180 ml hot",
  batchNote = "Instant batch · E&D",
  className = "",
}: LabeledPackagingProps) {
  return (
    <svg
      viewBox="0 0 160 200"
      aria-hidden="true"
      className={`max-w-full ${className}`}
    >
      <rect x={34} y={8} width={92} height={28} rx={8} fill={INK} />
      <rect x={18} y={34} width={124} height={158} rx={34} fill={packColor} />
      <rect x={30} y={50} width={12} height={120} rx={6} fill="#FFFFFF" opacity={0.5} />
      {backLabel ? (
        <BackLabelCard
          x={28}
          y={52}
          width={104}
          height={126}
          rx={14}
          ingredients={ingredients}
          allergens={allergens}
          brewRatio={brewRatio}
          batchNote={batchNote}
          compact
        />
      ) : (
        <>
          <ellipse cx={82} cy={115} rx={46} ry={36} fill={MILK} />
          <text
            x={82}
            y={112}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={24}
            fill={INK}
          >
            {labelTop}
          </text>
          <text
            x={82}
            y={136}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={24}
            fill={INK}
          >
            {labelBottom}
          </text>
        </>
      )}
    </svg>
  );
}

export function TinSvg({
  packColor = LILAC,
  labelTop,
  labelBottom,
  backLabel = false,
  ingredients = "Stone-milled cocoa solids (62%), cane sugar, sea salt.",
  allergens = "Dairy-free. Packed where nuts are handled.",
  brewRatio = "3 tbsp : 200 ml milk",
  batchNote = "Stone-milled · E&D",
  className = "",
}: LabeledPackagingProps) {
  return (
    <svg
      viewBox="0 0 220 240"
      aria-hidden="true"
      className={`max-w-full ${className}`}
    >
      <rect x={20} y={42} width={180} height={180} rx={20} fill={packColor} />
      <ellipse cx={110} cy={222} rx={90} ry={14} fill={packColor} />
      <ellipse cx={110} cy={42} rx={96} ry={18} fill={INK} />
      <rect x={34} y={60} width={14} height={150} rx={7} fill="#FFFFFF" opacity={0.4} />
      {backLabel ? (
        <BackLabelCard
          x={40}
          y={72}
          width={140}
          height={138}
          rx={12}
          ingredients={ingredients}
          allergens={allergens}
          brewRatio={brewRatio}
          batchNote={batchNote}
        />
      ) : (
        <>
          <path d="M20 100q90-30 180 0v80q-90 30-180 0z" fill={MILK} />
          <text
            x={110}
            y={138}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={38}
            fill={INK}
          >
            {labelTop}
          </text>
          <text
            x={110}
            y={176}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={38}
            fill={INK}
          >
            {labelBottom}
          </text>
        </>
      )}
    </svg>
  );
}

export function FlakesSvg({
  backLabel = false,
  ingredients = "Single-origin cocoa mass, cocoa butter, unrefined cane sugar.",
  allergens = "May contain traces of milk and tree nuts.",
  brewRatio = "40 g flakes : 180 ml milk",
  batchNote = "70% shaved dark · E&D",
  className = "",
}: PackagingBaseProps) {
  if (backLabel) {
    return (
      <svg
        viewBox="0 0 220 190"
        aria-hidden="true"
        className={`max-w-full ${className}`}
      >
        <path d="M36 32l32-12 11 26-28 16z" fill={COCOA_DRIP} />
        <path d="M142 26l34-10 10 28-30 16z" fill="#8A5F4E" />
        <path d="M90 18l30-10 10 24-28 14z" fill="#5A3A36" />
        <BackLabelCard
          x={28}
          y={20}
          width={164}
          height={130}
          rx={14}
          ingredients={ingredients}
          allergens={allergens}
          brewRatio={brewRatio}
          batchNote={batchNote}
        />
        <path d="M12 150q98 62 196 0z" fill={SKY} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 190"
      aria-hidden="true"
      className={`max-w-full ${className}`}
    >
      <path d="M20 90l44-14 14 38-38 22z" fill={COCOA_DRIP} />
      <path d="M70 50l44-14 14 38-38 22z" fill="#8A5F4E" />
      <path d="M128 84l44-14 14 38-38 22z" fill="#5A3A36" />
      <path d="M60 116l44-14 14 38-38 22z" fill={BEAN} />
      <path d="M120 128l44-14 14 38-38 22z" fill="#8A5F4E" />
      <path d="M5 140q105 80 210 0z" fill={SKY} />
    </svg>
  );
}

export function SachetPackSvg({
  backLabel = false,
  ingredients = "Stone-milled cocoa, cane sugar, sea salt (10 × 25 g pouches).",
  allergens = "Dairy-free. Packed where nuts are handled.",
  brewRatio = "1 sachet : 180 ml hot milk",
  batchNote = "Ten quiet cups · E&D",
  className = "",
}: PackagingBaseProps) {
  if (backLabel) {
    return (
      <svg
        viewBox="0 0 220 190"
        aria-hidden="true"
        className={`max-w-full ${className}`}
      >
        <g transform="rotate(-14 110 185)">
          <rect x={48} y={24} width={78} height={140} rx={8} fill={SKY} />
        </g>
        <g transform="rotate(14 110 185)">
          <rect x={94} y={24} width={78} height={140} rx={8} fill={PISTACHIO} />
        </g>
        <BackLabelCard
          x={40}
          y={18}
          width={140}
          height={154}
          rx={10}
          ingredients={ingredients}
          allergens={allergens}
          brewRatio={brewRatio}
          batchNote={batchNote}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 190"
      aria-hidden="true"
      className={`max-w-full ${className}`}
    >
      <g transform="rotate(-26 110 190)">
        <rect x={72} y={35} width={76} height={140} rx={6} fill={SKY} />
        <path d="M72 52h76" stroke={INK} strokeDasharray="5 5" />
      </g>
      <g transform="rotate(26 110 190)">
        <rect x={72} y={35} width={76} height={140} rx={6} fill={PISTACHIO} />
        <path d="M72 52h76" stroke={INK} strokeDasharray="5 5" />
      </g>
      <g>
        <rect x={72} y={35} width={76} height={140} rx={6} fill={BUTTER} />
        <path d="M72 52h76" stroke={INK} strokeDasharray="5 5" />
      </g>
      <text
        x={110}
        y={100}
        textAnchor="middle"
        fontFamily={FONT_HAND}
        fontSize={26}
        fill={INK}
      >
        ten
      </text>
      <text
        x={110}
        y={126}
        textAnchor="middle"
        fontFamily={FONT_HAND}
        fontSize={26}
        fill={INK}
      >
        cups
      </text>
    </svg>
  );
}

export function BottleSvg({
  packColor = APRICOT,
  labelTop,
  labelBottom,
  backLabel = false,
  ingredients = "Filtered water, 100% single-origin roasted arabica coffee.",
  allergens = "Naturally allergen-free. Keep chilled.",
  brewRatio = "1 part : 2 parts milk",
  batchNote = "18-hr steep · E&D",
  className = "",
}: LabeledPackagingProps) {
  return (
    <svg
      viewBox="0 0 120 300"
      aria-hidden="true"
      className={`max-w-full ${className}`}
    >
      <rect x={44} y={6} width={32} height={24} rx={5} fill={INK} />
      <path
        d="M46 28h28v45q34 20 34 55v145q0 20-20 20H32q-20 0-20-20V128q0-35 34-55z"
        fill={COCOA_DRIP}
      />
      <rect x={24} y={95} width={9} height={180} rx={4} fill="#FFFFFF" opacity={0.4} />
      {backLabel ? (
        <BackLabelCard
          x={16}
          y={106}
          width={88}
          height={162}
          rx={10}
          ingredients={ingredients}
          allergens={allergens}
          brewRatio={brewRatio}
          batchNote={batchNote}
          compact
        />
      ) : (
        <>
          <rect x={12} y={145} width={96} height={92} fill={packColor} />
          <text
            x={60}
            y={182}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={30}
            fill={INK}
          >
            {labelTop}
          </text>
          <text
            x={60}
            y={212}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={30}
            fill={INK}
          >
            {labelBottom}
          </text>
        </>
      )}
    </svg>
  );
}

export function CanSvg({
  packColor = LILAC,
  labelTop,
  labelBottom,
  backLabel = false,
  ingredients = "Oat milk, arabica espresso, cane sugar, sea salt.",
  allergens = "Check label for oats or milk.",
  brewRatio = "Best chilled · tilt once",
  batchNote = "240 ml · E&D",
  className = "",
}: LabeledPackagingProps) {
  return (
    <svg
      viewBox="0 0 120 210"
      aria-hidden="true"
      className={`max-w-full ${className}`}
    >
      <rect x={10} y={16} width={100} height={184} rx={18} fill={packColor} />
      <ellipse cx={60} cy={18} rx={40} ry={9} fill={INK} />
      <rect x={22} y={32} width={10} height={150} rx={5} fill="#FFFFFF" opacity={0.5} />
      {backLabel ? (
        <BackLabelCard
          x={16}
          y={36}
          width={88}
          height={150}
          rx={10}
          ingredients={ingredients}
          allergens={allergens}
          brewRatio={brewRatio}
          batchNote={batchNote}
          compact
        />
      ) : (
        <>
          <ellipse cx={62} cy={108} rx={38} ry={48} fill={MILK} />
          <text
            x={62}
            y={104}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={28}
            fill={INK}
          >
            {labelTop}
          </text>
          <text
            x={62}
            y={132}
            textAnchor="middle"
            fontFamily={FONT_HAND}
            fontSize={28}
            fill={INK}
          >
            {labelBottom}
          </text>
        </>
      )}
    </svg>
  );
}

/** Optional small roasted ground mound accent matching the design screen */
export function GroundMoundSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 90" aria-hidden="true" className={`max-w-full ${className}`}>
      <path d="M5 85q35-10 55-60q20-25 40 0q20 50 55 60z" fill={BEAN} />
      <circle cx={66} cy={58} r={3} fill={APRICOT} />
      <circle cx={92} cy={44} r={4} fill={BUTTER} />
      <circle cx={104} cy={70} r={3} fill={APRICOT} />
    </svg>
  );
}
