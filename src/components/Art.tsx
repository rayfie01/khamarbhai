export function Produce({ type = "tomato" }: { type?: string }) {
  return (
    <svg
      className="produce"
      viewBox="0 0 400 320"
      role="img"
      aria-label={`Original illustration of ${type}`}
    >
      <defs>
        <radialGradient id={`red-${type}`} cx="32%" cy="25%">
          <stop stopColor="#fa9a62" />
          <stop offset=".48" stopColor="#e45c38" />
          <stop offset="1" stopColor="#a72e21" />
        </radialGradient>
      </defs>
      <ellipse
        cx="204"
        cy="272"
        rx="135"
        ry="15"
        fill="#173b26"
        opacity=".12"
      />
      {type === "tomato" ? (
        <>
          {[
            [140, 165, 72],
            [258, 177, 79],
            [204, 110, 66],
          ].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill={`url(#red-${type})`} />
              <path
                d={`M${x} ${y - r + 20} l-30 -14 22 0 3 -19 10 18 24 -8 -18 19 13 14 -23 -5 -17 11z`}
                fill="#355d2b"
              />
              <path
                d={`M${x} ${y - r + 15}q-5 -25 12 -33`}
                fill="none"
                stroke="#466b32"
                strokeWidth="6"
              />
            </g>
          ))}
        </>
      ) : type === "egg" ? (
        <>
          {[110, 200, 275].map((x, i) => (
            <ellipse
              key={x}
              cx={x}
              cy={160 + (i % 2) * 35}
              rx="49"
              ry="68"
              fill={i === 1 ? "#e1bb89" : "#f0dbb6"}
            />
          ))}
        </>
      ) : type === "rice" ? (
        <>
          <path d="M95 130L300 130 280 260Q200 290 115 260Z" fill="#be9a62" />
          <ellipse cx="197" cy="130" rx="104" ry="38" fill="#eee2bd" />
          {Array.from({ length: 65 }, (_, i) => (
            <ellipse
              key={i}
              cx={110 + ((i * 31) % 175)}
              cy={110 + ((i * 17) % 43)}
              rx="8"
              ry="3"
              fill={i % 2 ? "#fff6dc" : "#d5c697"}
            />
          ))}
        </>
      ) : type === "fish" ? (
        <>
          <path
            d="M64 168Q190 42 310 158L365 109 350 204 310 175Q190 275 64 168"
            fill="#729593"
          />
          <path d="M100 168Q210 96 310 163Q204 208 100 168" fill="#a9bfaf" />
          <circle cx="106" cy="155" r="7" fill="#173b26" />
        </>
      ) : type === "milk" ? (
        <>
          <path
            d="M155 75H244L258 244Q200 273 140 244Z"
            fill="#e7e6d4"
            stroke="#adc2ac"
            strokeWidth="3"
          />
          <rect x="153" y="58" width="94" height="28" rx="5" fill="#295b40" />
          <rect x="143" y="145" width="112" height="65" fill="#82a174" />
          <text x="198" y="184" textAnchor="middle" fill="#fff" fontSize="22">
            দুধ
          </text>
        </>
      ) : (
        <>
          <path
            d="M90 140Q180 90 280 138L320 110 328 145 295 180 275 193 267 260 247 260 238 203 140 204 128 260 106 260 111 185Z"
            fill="#9a704c"
          />
          <path
            d="M310 123L303 92M322 121L335 95"
            stroke="#bca482"
            strokeWidth="8"
          />
        </>
      )}
    </svg>
  );
}
export function Landscape() {
  return (
    <svg
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid slice"
      className="landscape"
      aria-label="Original illustrated Bangladesh harvest landscape"
      role="img"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#cbd9b3" />
          <stop offset="1" stopColor="#f4e2a5" />
        </linearGradient>
        <linearGradient id="field" x2="0" y2="1">
          <stop stopColor="#72915a" />
          <stop offset="1" stopColor="#254d34" />
        </linearGradient>
      </defs>
      <rect width="1400" height="900" fill="url(#sky)" />
      <circle cx="1090" cy="205" r="98" fill="#f5e5ae" />
      <path d="M0 400Q250 260 460 384T900 335T1400 380V900H0" fill="#8ba77d" />
      <path d="M0 500Q400 350 750 470T1400 420V900H0" fill="url(#field)" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M${-400 + i * 190} 950Q${500 + i * 40} 550 ${1000 + i * 17} 400`}
          stroke={i % 2 ? "#adbd72" : "#d4ca81"}
          strokeWidth={i % 2 ? 34 : 5}
          fill="none"
          opacity=".65"
        />
      ))}
      <path
        d="M880 428q100 100 80 180t100 310"
        fill="none"
        stroke="#c9bd88"
        strokeWidth="28"
      />
      <g fill="#294f37">
        <path d="M1160 350v-210h8v210" />
        <path d="M1162 150q-120-60-150 10 80-28 150 2-100 12-110 90 55-62 114-80 70 30 92 90 17-65-85-102 90-22 149 16-40-82-147-23z" />
      </g>
      <g transform="translate(760 340)">
        <path d="M0 55L70 4 142 55" fill="#705f42" />
        <path d="M17 51H124V110H17Z" fill="#c0ab77" />
        <rect x="64" y="70" width="25" height="40" fill="#435b3b" />
      </g>
      <g transform="translate(1000 515)">
        <circle r="15" fill="#ae7848" />
        <path d="M-31-6Q0-48 33-5Z" fill="#decb8d" />
        <path d="M-16 17h34l13 65h-58z" fill="#d2b17c" />
        <path d="M-13 80l-4 58M14 80l10 58" stroke="#344f36" strokeWidth="12" />
        <path
          d="M-14 31l-34 39M17 31l38 22"
          stroke="#a67d50"
          strokeWidth="10"
        />
      </g>
    </svg>
  );
}
