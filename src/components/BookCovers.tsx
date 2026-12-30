import type { ReactNode } from 'react';

type CoverProps = {
  author: string;
  lines: string[];
  fontSize: number;
  background: string;
  color: string;
  children: ReactNode;
};

type StalkProps = {
  path: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
};

const stalks: StalkProps[] = [
  { path: 'M22 176Q22 134 27 121', x: 27, y: 121, rotation: 7.6, scale: 0.85 },
  { path: 'M64 176Q64 137 70 125', x: 70, y: 125, rotation: 9, scale: 0.8 },
  { path: 'M104 176Q104 139 110 129', x: 110, y: 129, rotation: 9, scale: 0.8 },
  {
    path: 'M142 176Q142 136 147 125',
    x: 147,
    y: 125,
    rotation: 7.6,
    scale: 0.85,
  },
  { path: 'M40 176Q40 123 48 107', x: 48, y: 107, rotation: 12, scale: 1.1 },
  { path: 'M82 176Q82 128 90 116', x: 90, y: 116, rotation: 12, scale: 1.05 },
  { path: 'M122 176Q122 130 130 118', x: 130, y: 118, rotation: 12, scale: 1 },
];

const Cover = ({
  author,
  lines,
  fontSize,
  background,
  color,
  children,
}: CoverProps) => {
  return (
    <div className="relative overflow-hidden rounded-l rounded-r-lg shadow-[14px_0_28px_-10px_#0006] after:absolute after:inset-0 after:bg-[linear-gradient(90deg,#0003,#fff5_2.5%,#0002_5%,#0000_9%)]">
      <svg viewBox="0 0 160 240" className="w-full">
        <rect width="160" height="240" fill={background} />
        {children}
        <text x="14" y="27" fontSize="11" fontWeight="600" fill={color}>
          {author}
        </text>
        <text
          fontSize={fontSize}
          fontWeight="900"
          letterSpacing="-0.6"
          fill={color}
        >
          {lines.map((line, index) => (
            <tspan
              key={line}
              x="13"
              y={222 - (lines.length - 1 - index) * fontSize}
            >
              {line}
            </tspan>
          ))}
        </text>
      </svg>
    </div>
  );
};

const Stalk = ({ path, x, y, rotation, scale }: StalkProps) => {
  return (
    <>
      <path d={path} fill="none" stroke="#a9660f" strokeWidth={2.4 * scale} />
      <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
        <path
          d="M0 0V-50M0-32l-5-14M0-32l5-14"
          fill="none"
          stroke="#c98212"
          strokeWidth="1.4"
        />
        <g fill="#f4b52c">
          {[-4, -12, -20, -28].map((grainY) => (
            <g key={grainY} transform={`translate(0 ${grainY})`}>
              <ellipse
                rx="3.4"
                ry="6"
                transform="translate(-4.3 0) rotate(-24)"
              />
              <ellipse
                rx="3.4"
                ry="6"
                transform="translate(4.3 0) rotate(24)"
              />
            </g>
          ))}
          <ellipse cy="-36" rx="3.2" ry="6.5" />
        </g>
      </g>
    </>
  );
};

export const ManufacturingConsentCover = () => {
  return (
    <Cover
      author="Edward S. Herman"
      lines={['Manufacturing', 'Consent']}
      fontSize={19}
      background="#efe8d2"
      color="#231f20"
    >
      <path d="M0 62h160v78H0z" fill="#c9301f" />
      <path
        d="M0 74h160M0 88h160M0 102h160M0 116h160M0 130h160"
        stroke="#efe8d2"
        strokeWidth="5"
      />
    </Cover>
  );
};

export const NineteenEightyFourCover = () => {
  return (
    <Cover
      author="George Orwell"
      lines={['1984']}
      fontSize={50}
      background="#181717"
      color="#ffffff"
    >
      <circle cx="80" cy="112" r="50" fill="#ffffff" />
      <circle cx="80" cy="112" r="31" fill="#f2452b" />
      <circle cx="80" cy="112" r="14" fill="#181717" />
    </Cover>
  );
};

export const CatcherInTheRyeCover = () => {
  return (
    <Cover
      author="J. D. Salinger"
      lines={['The Catcher', 'in the Rye']}
      fontSize={24}
      background="#a5d3ea"
      color="#2b1a06"
    >
      <circle cx="118" cy="66" r="21" fill="#fff6e0" />
      <path d="M0 138q44-16 86-6t74-8v60H0z" fill="#f0c25a" />
      {stalks.map((stalk) => (
        <Stalk key={stalk.path} {...stalk} />
      ))}
      <path d="M0 162q40-12 82-3t78-4v85H0z" fill="#e6a02f" />
    </Cover>
  );
};

export const TheStrangerCover = () => {
  return (
    <Cover
      author="Albert Camus"
      lines={['The', 'Stranger']}
      fontSize={31}
      background="#1d3f7a"
      color="#ffffff"
    >
      <circle cx="104" cy="88" r="42" fill="#fff6e6" />
      <path d="M0 122h160v22H0z" fill="#4f9be0" />
      <path d="M0 142q40-8 80-2t80-4v24H0z" fill="#f0cf94" />
      <circle cx="44" cy="100" r="6.5" fill="#0e1d3a" />
      <path d="M36 146v-28q0-9 8-9t8 9v28z" fill="#0e1d3a" />
    </Cover>
  );
};
