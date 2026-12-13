import { Box, Gem, Leaf, MapPin, Orbit, Sprout } from "lucide-react";

const symbols = { "fresh-ktm": Box, goldengoose: Gem, lofam: Leaf, howapp: Sprout, spelly: Orbit, otonomis: MapPin };

// Small schematics for the project index. The written title carries the meaning.
export default function ProjectMark({ id }: { id: string }) {
  const Symbol = symbols[id as keyof typeof symbols];
  return <span aria-hidden="true" className={"project-mark mark-" + id}>
    {Symbol ? <Symbol size={38} strokeWidth={1.3} /> :
      <svg viewBox="0 0 112 76" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {id === "whoslive" && <>
          {[29, 21].map(r => <g key={r}>{[-1, 1].map(d => <path key={d} transform={"translate(56 38) scale(" + d + " 1)"} d={"M" + r * .73 + " " + (-r * .68) + "a" + r + " " + r + " 0 0 1 0 " + (r * 1.36)} />)}</g>)}
          <circle cx="56" cy="38" r="14" fill="var(--mark-paper)" />
          <path d="M53 32l9 6-9 6Z" fill="currentColor"/>
        </>}
        {id === "fluxmap" && <>
          <path d="M20 20h15c16 0 16 18 31 18h24M20 56h15c16 0 16-18 31-18M20 38h70M82 30l8 8-8 8" />
          {[20,38,56].map(y => <circle key={y} cx="23" cy={y} r="4" fill="var(--mark-paper)"/>)}
          <rect x="47" y="28" width="20" height="20" rx="3" fill="currentColor"/>
          <path d="M53 38l3 3 6-6" stroke="var(--mark-paper)"/>
        </>}
        {id === "radar" && <>
          {[10,19,28].map(r => <circle key={r} cx="56" cy="38" r={r} opacity=".75" />)}
          <path d="M56 38L76 18A28 28 0 0 0 56 10Z" fill="currentColor" opacity=".25" stroke="none"/>
          <path d="M56 38l20-20M56 6v9m0 46v9M24 38h9m46 0h9"/>
          <circle cx="68" cy="26" r="3" fill="currentColor"/><circle cx="40" cy="47" r="2.5" fill="currentColor"/>
        </>}
        {id === "farspeak" && <>
          <path d="M29 24v27a19 7 0 0 0 38 0V24M29 37a19 7 0 0 0 38 0"/>
          <ellipse cx="48" cy="24" rx="19" ry="7"/>
          <path d="M56 30h29v18H72l-9 7v-7h-7Z" fill="var(--mark-paper)"/>
          <path d="M63 39h1m6 0h1m6 0h1" strokeWidth="3"/>
        </>}
      </svg>}
  </span>;
}
