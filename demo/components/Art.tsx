export function Mascot({ size = 150, wave = false }: { size?: number; wave?: boolean }) {
  return (
    <svg className={wave ? "mascot wave" : "mascot"} width={size} height={size * 1.15} viewBox="0 0 200 230" aria-hidden="true">
      <ellipse cx="100" cy="220" rx="52" ry="8" fill="#0b1033" opacity=".18" />
      <path d="M100 18 C130 62 160 92 160 130 A60 60 0 0 1 40 130 C40 92 70 62 100 18Z" fill="#c7f23b" stroke="#0b1033" strokeWidth="6" strokeLinejoin="round" />
      <path d="M58 70 Q100 40 142 70 L136 84 Q100 64 64 84Z" fill="#1f2ce6" stroke="#0b1033" strokeWidth="6" strokeLinejoin="round" />
      <path d="M120 78 Q150 80 160 92" fill="none" stroke="#0b1033" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="82" cy="118" rx="12" ry="15" fill="#fff" stroke="#0b1033" strokeWidth="5" />
      <ellipse cx="118" cy="118" rx="12" ry="15" fill="#fff" stroke="#0b1033" strokeWidth="5" />
      <circle cx="85" cy="121" r="5" fill="#0b1033" />
      <circle cx="121" cy="121" r="5" fill="#0b1033" />
      <path d="M80 150 Q100 168 120 150" fill="#fff" stroke="#0b1033" strokeWidth="5" strokeLinecap="round" />
      <rect x="68" y="182" width="22" height="26" rx="6" fill="#1f2ce6" stroke="#0b1033" strokeWidth="5" />
      <rect x="110" y="182" width="22" height="26" rx="6" fill="#1f2ce6" stroke="#0b1033" strokeWidth="5" />
      <path d="M60 206 h34 v10 h-34z M106 206 h34 v10 h-34z" fill="#fff" stroke="#0b1033" strokeWidth="5" strokeLinejoin="round" />
      <g className="arm">
        <path d="M156 128 Q180 116 184 92" fill="none" stroke="#0b1033" strokeWidth="6" strokeLinecap="round" />
        <path d="M176 70 l12 -4 l4 10 l-6 6 l6 6 l-4 10 l-12 -4 l-4 -14z" fill="#fff" stroke="#0b1033" strokeWidth="5" strokeLinejoin="round" />
      </g>
      <path d="M44 128 Q24 140 26 160" fill="none" stroke="#0b1033" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, name = "" }: { light?: boolean; name?: string }) {
  const ink = light ? "#fff" : "#0b1033";
  return (
    <span className="logo" style={{ color: ink }}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" rx="11" fill="#c7f23b" stroke="#0b1033" strokeWidth="2.5" />
        <path d="M20 8 C26 16 30 21 30 26 A10 10 0 0 1 10 26 C10 21 14 16 20 8Z" fill="#1f2ce6" stroke="#0b1033" strokeWidth="2.5" />
        <path d="M15 27 Q20 32 25 27" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {name ? <span className={name.length > 14 ? "logo-word long" : "logo-word"}>{name}</span> : <span className="logo-word">Votre<em>Logo</em></span>}
    </span>
  );
}

const paths: Record<string, React.ReactNode> = {
  drop: <path d="M50 14 C64 34 76 48 76 62 A26 26 0 0 1 24 62 C24 48 36 34 50 14Z" />,
  pipe: <path d="M14 34 h44 a14 14 0 0 1 14 14 v38 h-18 v-34 h-40z M66 82 h28 v12 h-28z" />,
  tank: <path d="M30 16 h40 a8 8 0 0 1 8 8 v52 a8 8 0 0 1 -8 8 h-40 a8 8 0 0 1 -8 -8 v-52 a8 8 0 0 1 8 -8z M40 84 v10 M60 84 v10" />,
  flame: <path d="M50 12 C60 30 74 40 74 60 A24 24 0 0 1 26 60 C26 46 36 40 38 28 C44 36 46 40 50 42 C52 32 50 22 50 12Z" />,
  tap: <path d="M20 30 h44 a16 16 0 0 1 16 16 v14 h-16 v-10 h-44z M36 18 h12 v12 h-12z M70 66 q4 8 0 12 q-4 -4 0 -12z" />,
  bath: <path d="M12 50 h76 v10 a20 20 0 0 1 -20 20 h-36 a20 20 0 0 1 -20 -20z M22 50 v-30 a8 8 0 0 1 16 0 M28 80 l-4 10 M72 80 l4 10" />,
};

export function ServiceArt({ icon }: { icon: string }) {
  return (
    <svg viewBox="0 0 100 100" className="svc-art" aria-hidden="true">
      <circle cx="50" cy="54" r="44" fill="#c7f23b" opacity=".35" />
      <g fill="#1f2ce6" stroke="#0b1033" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">{paths[icon]}</g>
    </svg>
  );
}
