import {interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../ThemeContext";
import {withAlpha} from "../themes";

type Props = {
  size?: number;
};

export const Presenter: React.FC<Props> = ({size = 230}) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const waveColor = theme.colors.accentSoft;

  const bob = Math.sin(frame / 20) * 4;
  const armSway = Math.sin(frame / 15) * 4;
  const blinkCycle = frame % 96;
  const blinking = blinkCycle > 88;
  const talking =
    Math.abs(Math.sin(frame / 3.2)) * (0.55 + 0.45 * Math.sin(frame / 11));
  const mouthOpen = 3 + talking * 9;
  const brow = interpolate(Math.sin(frame / 24), [-1, 1], [-2, 1]);

  return (
    <div
      style={{
        position: "absolute",
        right: 64,
        bottom: 28,
        width: size,
        height: size * 1.28,
        filter: "drop-shadow(0 24px 36px rgba(0, 0, 0, 0.55))",
      }}
    >
      <svg viewBox="0 0 240 306" width="100%" height="100%">
        <defs>
          <linearGradient id="blazer" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#24466F" />
            <stop offset="100%" stopColor="#122846" />
          </linearGradient>
          <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8D2B4" />
            <stop offset="100%" stopColor="#E7B48F" />
          </linearGradient>
        </defs>

        <ellipse cx="120" cy="294" rx="82" ry="11" fill="rgba(0,0,0,0.38)" />

        <g transform={`translate(0, ${bob})`}>
          {/* Raised arm holding a pointer, pointing toward the lesson board */}
          <g transform={`rotate(${armSway} 62 198)`}>
            <path
              d="M68 200 C44 188 30 170 24 148"
              stroke="#1B3A60"
              strokeWidth="24"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M24 150 L-4 106"
              stroke="#F8FAFC"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="23" cy="147" r="13" fill="url(#skin)" />
          </g>

          {/* Torso */}
          <path
            d="M44 300 C44 230 72 204 120 204 C168 204 196 230 196 300 Z"
            fill="url(#blazer)"
          />
          <path
            d="M120 204 L98 224 L114 300 L126 300 L142 224 Z"
            fill="#E2F2FF"
            opacity="0.95"
          />
          <path
            d="M120 214 L112 300 L128 300 Z"
            fill="#38BDF8"
            opacity="0.85"
          />
          <path
            d="M96 224 L120 252 L144 224 L136 216 L120 236 L104 216 Z"
            fill="#F8FAFC"
            opacity="0.92"
          />
          <circle cx="168" cy="256" r="5" fill="#FBBF24" />

          {/* Neck */}
          <rect x="104" y="176" width="32" height="34" rx="14" fill="#D9A581" />

          {/* Ears */}
          <circle cx="68" cy="128" r="12" fill="#E7B48F" />
          <circle cx="172" cy="128" r="12" fill="#E7B48F" />

          {/* Head */}
          <path
            d="M72 116 C72 78 94 58 120 58 C146 58 168 78 168 116 L168 142 C168 174 146 194 120 194 C94 194 72 174 72 142 Z"
            fill="url(#skin)"
          />

          {/* Hair */}
          <path
            d="M68 112 C64 70 88 42 124 42 C156 42 178 66 174 108 C164 88 150 82 142 82 C130 92 104 88 92 96 C82 102 74 106 68 112 Z"
            fill="#2B1E1A"
          />
          <path
            d="M76 96 C84 72 102 60 124 60 C112 70 100 80 96 98 Z"
            fill="#3D2B24"
          />

          {/* Eyebrows */}
          <path
            d={`M88 ${99 + brow} Q98 ${93 + brow} 108 ${98 + brow}`}
            stroke="#2B1E1A"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M132 ${98 + brow} Q142 ${93 + brow} 152 ${99 + brow}`}
            stroke="#2B1E1A"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Glasses */}
          <circle
            cx="99"
            cy="119"
            r="17"
            fill="rgba(255,255,255,0.14)"
            stroke="#0F1B2D"
            strokeWidth="4"
          />
          <circle
            cx="141"
            cy="119"
            r="17"
            fill="rgba(255,255,255,0.14)"
            stroke="#0F1B2D"
            strokeWidth="4"
          />
          <path
            d="M116 119 L124 119"
            stroke="#0F1B2D"
            strokeWidth="4"
          />
          <path
            d="M82 117 L72 113"
            stroke="#0F1B2D"
            strokeWidth="3.5"
          />
          <path
            d="M158 117 L170 113"
            stroke="#0F1B2D"
            strokeWidth="3.5"
          />

          {/* Eyes */}
          <g opacity={blinking ? 0.15 : 1}>
            <circle cx="99" cy="119" r="5.5" fill="#1A120E" />
            <circle cx="141" cy="119" r="5.5" fill="#1A120E" />
            <circle cx="101" cy="117" r="1.8" fill="#FFFFFF" />
            <circle cx="143" cy="117" r="1.8" fill="#FFFFFF" />
          </g>

          {/* Nose */}
          <path
            d="M120 124 C118 136 116 142 122 145 C126 146 129 144 130 142"
            stroke="#C98F6D"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Mouth animating with narration */}
          <ellipse
            cx="120"
            cy="164"
            rx={13 + talking * 2}
            ry={mouthOpen}
            fill="#6B2A2A"
          />
          <ellipse
            cx="120"
            cy={164 - mouthOpen * 0.25}
            rx={9 + talking}
            ry={Math.max(1, mouthOpen * 0.45)}
            fill="#F8FAFC"
            opacity="0.75"
          />

          {/* Collar / shoulders accent */}
          <path
            d="M198 170 C206 196 210 236 208 280"
            stroke={withAlpha(waveColor, 0.35)}
            strokeWidth="3"
            fill="none"
          />

          {/* Speaking waves */}
          <g
            opacity={interpolate(
              Math.sin(frame / 8),
              [-1, 1],
              [0.15, 0.65],
            )}
          >
            <path
              d="M186 128 C196 138 196 156 186 166"
              stroke={waveColor}
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M198 116 C214 134 214 160 198 178"
              stroke={waveColor}
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};
