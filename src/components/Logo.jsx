/**
 * The ShiroNeko Line station badge: a sakura line ring with cat ears (shiro neko = white cat),
 * the station code SN 99 inside, and a cherry-blossom charm hanging from the collar.
 * Text is live HTML so it renders in Overpass. At 40px and below the code is unreadable,
 * so the small mark puts the blossom in the face instead (same as public/favicon.svg).
 */
const EARS = "M12.5 21 14 3.5l14.5 9.2Z M51.5 21 50 3.5l-14.5 9.2Z";

/**
 * Five separate petals, each a broad rounded teardrop with a deep V notch at its tip,
 * set apart from the centre so the gaps read as a flower, not a gear. Drawn for r = 10.
 */
const PETAL = "M0 -2.2 C-3.6 -3.4 -5.6 -7.2 -4.2 -9.6 C-3.4 -10.9 -1.6 -10.9 0 -8.4 C1.6 -10.9 3.4 -10.9 4.2 -9.6 C5.6 -7.2 3.6 -3.4 0 -2.2Z";

export const Sakura = ({ cx, cy, r, fill = "var(--color-line)", center = "var(--color-board)", className }) => (
  <g transform={`translate(${cx} ${cy}) scale(${r / 10})`}>
    <g className={className}>
    {[0, 72, 144, 216, 288].map((a) => (
      <path key={a} d={PETAL} transform={`rotate(${a})`} fill={fill} />
    ))}
    <circle r="1.5" fill={fill} />
    <circle r="0.7" fill={center} />
    </g>
  </g>
);

const Logo = ({ size = 40, className = "inline-block" }) => {
  const small = size <= 40;
  const vbH = small ? 64 : 80; // the large badge hangs its charm below the ring
  return (
    <span aria-hidden="true" className={`sign-lit relative shrink-0 ${className}`} style={{ width: size, height: size * (vbH / 64) }}>
      <svg viewBox={`0 0 64 ${vbH}`} className="absolute inset-0 h-full w-full" focusable="false">
        <path d={EARS} fill="var(--color-line)" />
        <circle cx="32" cy="36" r="24" fill="var(--color-board)" stroke="var(--color-line)" strokeWidth={small ? 8 : 7} />
        {small ? (
          <Sakura cx={32} cy={37} r={17} className="bloom" />
        ) : (
          <g className="charm">
            <path d="M32 63.5 V67" stroke="var(--color-line)" strokeWidth="2" />
            <Sakura cx={32} cy={72.5} r={8} />
          </g>
        )}
      </svg>
      {!small && (
        <span
          className="absolute inset-x-0 flex flex-col items-center leading-[0.86] font-black text-ink"
          style={{ top: `${(21 / vbH) * 100}%`, fontSize: size * 0.24 }}
        >
          <span>SN</span>
          <span style={{ fontSize: "1.42em" }}>99</span>
        </span>
      )}
    </span>
  );
};

export default Logo;
