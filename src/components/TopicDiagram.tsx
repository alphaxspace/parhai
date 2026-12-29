import { DiagramType } from '../types';

interface TopicDiagramProps {
  type: DiagramType;
  activeSegment?: number;
  className?: string;
}

export function TopicDiagram({ type, activeSegment = 0, className = '' }: TopicDiagramProps) {
  const accent = '#65A30D';
  const bright = '#A3E635';
  const ink = '#142112';
  const muted = '#7A8C74';
  const grid = '#E4EAE0';

  const pulseOpacity = (idx: number) => (activeSegment === idx ? 1 : 0.45);

  return (
    <svg
      viewBox="0 0 400 225"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={`${type} concept diagram`}
    >
      <rect width="400" height="225" fill="#F7FAF3" />

      {/* Subtle blueprint grid */}
      <g stroke={grid} strokeWidth="0.75">
        {[50, 100, 150, 200, 250, 300, 350].map((x) => (
          <line key={`x-${x}`} x1={x} y1={0} x2={x} y2={225} />
        ))}
        {[45, 90, 135, 180].map((y) => (
          <line key={`y-${y}`} x1={0} y1={y} x2={400} y2={y} />
        ))}
      </g>

      {(type === 'parabola' || type === 'statistics') && (
        <g>
          <line x1="60" y1="185" x2="345" y2="185" stroke={ink} strokeWidth="1.5" />
          <line x1="120" y1="25" x2="120" y2="195" stroke={ink} strokeWidth="1.5" />
          {type === 'parabola' ? (
            <>
              <path
                d="M 105 42 Q 200 270 295 42"
                fill="none"
                stroke={accent}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="145" cy="185" r="5" fill={bright} stroke={ink} strokeWidth="1.5" opacity={pulseOpacity(1)} />
              <circle cx="255" cy="185" r="5" fill={bright} stroke={ink} strokeWidth="1.5" opacity={pulseOpacity(2)} />
              <circle cx="200" cy="156" r="5" fill={accent} stroke={ink} strokeWidth="1.5" opacity={pulseOpacity(0)} />
              <text x="200" y="143" textAnchor="middle" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
                Vertex (−b/2a)
              </text>
              <text x="315" y="177" fontSize="11" fill={muted} fontFamily="IBM Plex Mono, monospace">
                x
              </text>
              <text x="108" y="34" fontSize="11" fill={muted} fontFamily="IBM Plex Mono, monospace">
                y
              </text>
            </>
          ) : (
            <>
              {[
                { x: 140, h: 60 },
                { x: 175, h: 105 },
                { x: 210, h: 132 },
                { x: 245, h: 88 },
                { x: 280, h: 52 },
              ].map((b, i) => (
                <rect
                  key={b.x}
                  x={b.x}
                  y={185 - b.h}
                  width="30"
                  height={b.h}
                  fill={i === 2 ? accent : bright}
                  fillOpacity={activeSegment === i % 4 ? 0.9 : 0.45}
                  stroke={ink}
                  strokeWidth="1"
                />
              ))}
              <polyline
                points="155,125 190,80 225,53 260,97 295,133"
                fill="none"
                stroke={ink}
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            </>
          )}
        </g>
      )}

      {type === 'fractions' && (
        <g>
          <circle cx="135" cy="112" r="58" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
          <path d="M135,112 L135,54 A58,58 0 0,1 193,112 Z" fill={bright} stroke={ink} strokeWidth="1.2" />
          <path d="M135,112 L193,112 A58,58 0 0,1 135,170 Z" fill={accent} fillOpacity="0.65" stroke={ink} strokeWidth="1.2" />
          <line x1="135" y1="54" x2="135" y2="170" stroke={ink} strokeWidth="1.2" />
          <line x1="77" y1="112" x2="193" y2="112" stroke={ink} strokeWidth="1.2" />
          <rect x="235" y="75" width="110" height="28" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.2" />
          <rect x="235" y="75" width="55" height="28" rx="3" fill={bright} stroke={ink} strokeWidth="1" />
          <rect x="235" y="120" width="110" height="28" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.2" />
          <rect x="235" y="120" width="82" height="28" rx="3" fill={accent} fillOpacity="0.65" stroke={ink} strokeWidth="1" />
          <text x="290" y="65" textAnchor="middle" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
            1/2 = 2/4
          </text>
          <text x="290" y="168" textAnchor="middle" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
            3/4 = 0.75
          </text>
        </g>
      )}

      {(type === 'angles' || type === 'trigonometry') && (
        <g>
          <polygon points="95,175 295,175 295,55" fill={bright} fillOpacity="0.22" stroke={ink} strokeWidth="2" />
          <rect x="275" y="155" width="20" height="20" fill="none" stroke={accent} strokeWidth="1.8" />
          <path d="M 140 175 A 45 45 0 0 0 133 152" fill="none" stroke={accent} strokeWidth="2.5" />
          <text x="150" y="164" fontSize="12" fill={ink} fontFamily="IBM Plex Mono, monospace">
            θ
          </text>
          <text x="195" y="196" textAnchor="middle" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
            Base (a)
          </text>
          <text x="307" y="120" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
            Height (b)
          </text>
          <text x="172" y="102" fontSize="11" fill={accent} fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            Hypotenuse (c)
          </text>
        </g>
      )}

      {type === 'circuit' && (
        <g>
          <rect x="85" y="55" width="230" height="115" rx="6" fill="none" stroke={ink} strokeWidth="2" />
          {/* Battery */}
          <rect x="175" y="158" width="50" height="24" fill="#F7FAF3" />
          <line x1="192" y1="154" x2="192" y2="186" stroke={ink} strokeWidth="2.5" />
          <line x1="208" y1="162" x2="208" y2="178" stroke={accent} strokeWidth="4" />
          {/* Resistor zigzag */}
          <rect x="155" y="42" width="90" height="26" fill="#F7FAF3" />
          <polyline
            points="155,55 166,44 178,66 190,44 202,66 214,44 226,66 238,55 245,55"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
          />
          <circle cx="85" cy="112" r="14" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />
          <text x="85" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill={ink} fontFamily="IBM Plex Mono, monospace">
            A
          </text>
          <text x="200" y="34" textAnchor="middle" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
            Resistor (R)
          </text>
          <text x="200" y="203" textAnchor="middle" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
            V = I × R
          </text>
          <circle cx={120 + activeSegment * 40} cy="55" r="4" fill={bright} stroke={ink} strokeWidth="1" />
        </g>
      )}

      {(type === 'photosynthesis' || type === 'cell') && (
        <g>
          {type === 'photosynthesis' ? (
            <>
              <path
                d="M200,175 C135,165 110,105 165,55 C225,55 270,100 200,175 Z"
                fill={bright}
                fillOpacity="0.55"
                stroke={ink}
                strokeWidth="2"
              />
              <line x1="200" y1="175" x2="173" y2="72" stroke={accent} strokeWidth="2" />
              <line x1="191" y1="140" x2="225" y2="120" stroke={accent} strokeWidth="1.5" />
              <line x1="184" y1="110" x2="148" y2="105" stroke={accent} strokeWidth="1.5" />
              <circle cx="95" cy="52" r="20" fill={bright} stroke={accent} strokeWidth="1.5" />
              <text x="285" y="88" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
                CO₂ + H₂O
              </text>
              <text x="285" y="138" fontSize="11" fill={accent} fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                → O₂ + Glucose
              </text>
            </>
          ) : (
            <>
              <ellipse cx="200" cy="112" rx="108" ry="68" fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="200" cy="112" rx="97" ry="57" fill={bright} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
              <circle cx="178" cy="108" r="26" fill={accent} fillOpacity="0.45" stroke={ink} strokeWidth="1.8" />
              <circle cx="178" cy="108" r="9" fill={ink} />
              <ellipse cx="248" cy="96" rx="22" ry="11" fill={bright} stroke={ink} strokeWidth="1.2" />
              <ellipse cx="242" cy="134" rx="18" ry="9" fill="#FFFFFF" stroke={accent} strokeWidth="1.5" />
              <text x="178" y="150" textAnchor="middle" fontSize="10" fill={ink} fontFamily="IBM Plex Mono, monospace">
                Nucleus
              </text>
            </>
          )}
        </g>
      )}

      {type === 'prism' && (
        <g>
          <polygon points="200,45 135,170 265,170" fill="#FFFFFF" fillOpacity="0.9" stroke={ink} strokeWidth="2" />
          <line x1="55" y1="138" x2="163" y2="115" stroke={ink} strokeWidth="2.5" />
          <line x1="163" y1="115" x2="236" y2="112" stroke={accent} strokeWidth="2" />
          <line x1="236" y1="112" x2="345" y2="95" stroke={bright} strokeWidth="3" />
          <line x1="236" y1="112" x2="345" y2="122" stroke={accent} strokeWidth="2.5" />
          <line x1="236" y1="112" x2="345" y2="148" stroke={ink} strokeWidth="2" strokeOpacity="0.7" />
          <text x="85" y="112" fontSize="10" fill={muted} fontFamily="IBM Plex Mono, monospace">
            Incident
          </text>
          <text x="292" y="84" fontSize="10" fill={ink} fontFamily="IBM Plex Mono, monospace">
            Refracted
          </text>
        </g>
      )}

      {type === 'atom' && (
        <g>
          <ellipse cx="200" cy="112" rx="100" ry="38" fill="none" stroke={accent} strokeWidth="1.6" />
          <ellipse cx="200" cy="112" rx="100" ry="38" transform="rotate(60 200 112)" fill="none" stroke={ink} strokeWidth="1.3" strokeOpacity="0.5" />
          <ellipse cx="200" cy="112" rx="100" ry="38" transform="rotate(-60 200 112)" fill="none" stroke={ink} strokeWidth="1.3" strokeOpacity="0.5" />
          <circle cx="200" cy="112" r="14" fill={accent} stroke={ink} strokeWidth="1.5" />
          <circle cx="300" cy="112" r="6" fill={bright} stroke={ink} strokeWidth="1.2" />
          <circle cx="150" cy="145" r="6" fill={bright} stroke={ink} strokeWidth="1.2" />
          <circle cx="250" cy="79" r="6" fill={bright} stroke={ink} strokeWidth="1.2" />
        </g>
      )}

      {type === 'motion' && (
        <g>
          <line x1="65" y1="175" x2="345" y2="175" stroke={ink} strokeWidth="1.8" />
          <line x1="65" y1="35" x2="65" y2="175" stroke={ink} strokeWidth="1.8" />
          <polygon points="65,175 280,65 280,175" fill={bright} fillOpacity="0.35" />
          <line x1="65" y1="175" x2="280" y2="65" stroke={accent} strokeWidth="3" />
          <circle cx="280" cy="65" r="5" fill={accent} stroke={ink} strokeWidth="1.5" />
          <text x="200" y="152" textAnchor="middle" fontSize="11" fill={ink} fontFamily="IBM Plex Mono, monospace">
            Area = Displacement
          </text>
          <text x="310" y="192" fontSize="10" fill={muted} fontFamily="IBM Plex Mono, monospace">
            Time (t)
          </text>
        </g>
      )}

      {(type === 'algorithm' || type === 'binary' || type === 'network') && (
        <g>
          {type === 'algorithm' && (
            <>
              <rect x="145" y="24" width="110" height="30" rx="15" fill={bright} stroke={ink} strokeWidth="1.5" />
              <text x="200" y="43" textAnchor="middle" fontSize="11" fontWeight="600" fill={ink} fontFamily="IBM Plex Mono, monospace">
                START
              </text>
              <line x1="200" y1="54" x2="200" y2="76" stroke={ink} strokeWidth="1.5" />
              <polygon points="200,76 265,112 200,148 135,112" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
              <text x="200" y="116" textAnchor="middle" fontSize="10" fill={ink} fontFamily="IBM Plex Mono, monospace">
                x &gt; 0 ?
              </text>
              <line x1="200" y1="148" x2="200" y2="170" stroke={ink} strokeWidth="1.5" />
              <rect x="135" y="170" width="130" height="30" rx="4" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
              <text x="200" y="189" textAnchor="middle" fontSize="10" fill={ink} fontFamily="IBM Plex Mono, monospace">
                OUTPUT RESULT
              </text>
              <line x1="265" y1="112" x2="325" y2="112" stroke={ink} strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="332" y="116" fontSize="10" fill={muted} fontFamily="IBM Plex Mono, monospace">
                Else
              </text>
            </>
          )}
          {type === 'binary' && (
            <g fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
              {['1', '0', '1', '1'].map((bit, i) => (
                <g key={i} transform={`translate(${90 + i * 62}, 70)`}>
                  <rect
                    width="48"
                    height="56"
                    rx="6"
                    fill={bit === '1' ? bright : '#FFFFFF'}
                    stroke={ink}
                    strokeWidth="1.5"
                  />
                  <text x="24" y="34" fontSize="20" fontWeight="700" fill={ink}>
                    {bit}
                  </text>
                  <text x="24" y="76" fontSize="10" fill={muted}>
                    2^{3 - i}
                  </text>
                </g>
              ))}
              <text x="200" y="180" fontSize="12" fill={accent} fontWeight="600">
                1011₂ = 11₁₀
              </text>
            </g>
          )}
          {type === 'network' && (
            <g>
              {[
                { cx: 200, cy: 60 },
                { cx: 105, cy: 145 },
                { cx: 200, cy: 155 },
                { cx: 295, cy: 145 },
              ].map((n, i) => (
                <g key={i}>
                  {i > 0 && <line x1="200" y1="60" x2={n.cx} y2={n.cy} stroke={accent} strokeWidth="2" />}
                  <circle
                    cx={n.cx}
                    cy={n.cy}
                    r={i === 0 ? 22 : 16}
                    fill={i === 0 ? bright : '#FFFFFF'}
                    stroke={ink}
                    strokeWidth="1.8"
                  />
                </g>
              ))}
              <text x="200" y="64" textAnchor="middle" fontSize="9" fontWeight="600" fill={ink} fontFamily="IBM Plex Mono, monospace">
                HUB
              </text>
              <line x1="105" y1="145" x2="295" y2="145" stroke={grid} strokeWidth="1.5" />
            </g>
          )}
        </g>
      )}

      {(type === 'grammar' || type === 'poem' || type === 'globe' || type === 'timeline' || type === 'constitution' || type === 'water-cycle') && (
        <g>
          {type === 'globe' && (
            <>
              <circle cx="200" cy="112" r="64" fill="#FFFFFF" stroke={ink} strokeWidth="2" />
              <ellipse cx="200" cy="112" rx="30" ry="64" fill="none" stroke={accent} strokeWidth="1.5" />
              <line x1="136" y1="112" x2="264" y2="112" stroke={accent} strokeWidth="1.5" />
              <ellipse cx="200" cy="80" rx="54" ry="12" fill="none" stroke={grid} strokeWidth="1.5" />
              <ellipse cx="200" cy="144" rx="54" ry="12" fill="none" stroke={grid} strokeWidth="1.5" />
            </>
          )}
          {type === 'water-cycle' && (
            <>
              <path d="M50,175 Q140,165 230,175 T360,175 L360,200 L50,200 Z" fill={bright} fillOpacity="0.4" stroke={accent} strokeWidth="1.5" />
              <ellipse cx="200" cy="64" rx="48" ry="18" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
              <path d="M125,155 Q125,105 160,82" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="5 3" />
              <path d="M235,84 L235,148" fill="none" stroke={ink} strokeWidth="2" />
              <text x="108" y="128" fontSize="9" fill={ink} fontFamily="IBM Plex Mono, monospace">
                Evap.
              </text>
              <text x="250" y="122" fontSize="9" fill={ink} fontFamily="IBM Plex Mono, monospace">
                Rain
              </text>
            </>
          )}
          {(type === 'timeline' || type === 'constitution') && (
            <>
              <line x1="60" y1="112" x2="340" y2="112" stroke={ink} strokeWidth="2" />
              {[95, 165, 235, 305].map((x, i) => (
                <g key={x}>
                  <circle cx={x} cy="112" r="9" fill={i === activeSegment % 4 ? accent : bright} stroke={ink} strokeWidth="1.5" />
                  <text x={x} y={i % 2 === 0 ? 85 : 148} textAnchor="middle" fontSize="10" fill={ink} fontFamily="IBM Plex Mono, monospace">
                    {type === 'timeline' ? ['1789', '1791', '1792', '1804'][i] : ['Law', 'Exec', 'Court', 'Vote'][i]}
                  </text>
                </g>
              ))}
            </>
          )}
          {(type === 'grammar' || type === 'poem') && (
            <g>
              <rect x="75" y="48" width="250" height="128" rx="8" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
              <rect x="98" y="74" width="120" height="10" rx="3" fill={bright} />
              <rect x="98" y="96" width="198" height="8" rx="3" fill={grid} />
              <rect x="98" y="114" width="170" height="8" rx="3" fill={grid} />
              <rect x="98" y="132" width="142" height="8" rx="3" fill={accent} fillOpacity="0.6" />
              <text x="98" y="158" fontSize="10" fill={muted} fontFamily="IBM Plex Mono, monospace">
                {type === 'grammar' ? 'Subject → Verb → Object' : 'Rhyme Scheme: A · B · A · B'}
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}
