import type { PreviewLayout } from '@/data/portfolio'

/** Abstract wireframe illustration standing in for confidential client screenshots. */
export default function ProjectPreview({ layout }: { layout: PreviewLayout }) {
  return (
    <svg viewBox="0 0 640 330" className="block w-full" fill="none" aria-hidden="true">
      <rect width="640" height="330" fill="#111318" />
      <path
        d="M0 66h640M0 132h640M0 198h640M0 264h640M80 0v330M160 0v330M240 0v330M320 0v330M400 0v330M480 0v330M560 0v330"
        stroke="#30332F"
        opacity=".45"
      />
      <rect x="59" y="37" width="522" height="256" rx="5" fill="#090A0C" stroke="#555850" />
      <path d="M59 68h522" stroke="#555850" />
      {[76, 88, 100].map((x) => (
        <circle key={x} cx={x} cy="53" r="2.5" fill="#858780" />
      ))}

      {layout === 'portal' && (
        <>
          <path d="M179 68v225" stroke="#30332F" />
          {[92, 116, 140, 164, 188].map((y, i) => (
            <rect key={y} x="78" y={y} width={i === 0 ? 76 : 53 + i * 4} height="5" rx="2" fill={i === 0 ? '#D7FF3F' : '#555850'} />
          ))}
          {[200, 322, 444].map((x) => (
            <rect key={x} x={x} y="91" width="110" height="49" fill="#111318" stroke="#30332F" />
          ))}
          {[160, 182, 204, 226, 248, 270].map((y) => (
            <path key={y} d={`M200 ${y}h354`} stroke="#30332F" />
          ))}
          <path d="M211 193h135m-135 22h98m-98 22h158m-158 22h119" stroke="#858780" strokeWidth="4" />
        </>
      )}

      {layout === 'inspection' && (
        <>
          <rect x="81" y="89" width="315" height="183" fill="#111318" stroke="#30332F" />
          <path d="M238 89v183M81 180h315" stroke="#555850" strokeDasharray="5 6" />
          <rect x="188" y="132" width="100" height="96" stroke="#D7FF3F" />
          <circle cx="238" cy="180" r="26" stroke="#858780" />
          {[93, 133, 173, 213].map((y) => (
            <rect key={y} x="415" y={y} width="142" height="28" fill="#111318" stroke="#30332F" />
          ))}
        </>
      )}

      {layout === 'editorial' && (
        <>
          <rect x="83" y="90" width="474" height="95" fill="#111318" stroke="#30332F" />
          <path d="M106 117h102m-102 19h153m-153 18h119" stroke="#858780" strokeWidth="5" />
          <path d="M385 168l50-48 36 29 26-22 44 41z" stroke="#D7FF3F" />
          {[83, 244, 405].map((x) => (
            <g key={x}>
              <rect x={x} y="204" width="152" height="63" fill="#111318" stroke="#30332F" />
              <path d={`M${x + 14} 225h67m-67 16h89`} stroke="#555850" strokeWidth="4" />
            </g>
          ))}
        </>
      )}
    </svg>
  )
}
