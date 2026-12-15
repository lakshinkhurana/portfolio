const icons = {
  mac: (
    <>
      <path fill="#e9e3d3" d="M5 1h21v2h2v24h-2v2H5v-2H3V3h2z"/>
      <path fill="#b3aa93" d="M6 29h19v2H6zM26 4h1v22h-1z" stroke="none"/>
      <rect x="7" y="5" width="17" height="14" rx="2" fill="#252527"/>
      <path stroke="#fffdf1" d="M12 8v3m6-3v3m-6 2v1h2v1h3v-1h2v-1"/>
      <path d="M17 23h8"/>
      <path stroke="#dd4833" d="M7 23h4"/><path stroke="#f5b536" d="M7 24h4"/><path stroke="#478074" d="M7 25h4"/>
    </>
  ),
  work: (
    <>
      <path fill="#eaa440" d="M2 26V6h11l3 4h13v16z"/>
      <path fill="#fff9e8" d="M5 11h22v11H5z"/>
      <path fill="#ffd665" d="M2 26l3-12h26l-3 12z"/>
      <path stroke="#fff4bb" d="M6 16h23"/>
    </>
  ),
  experience: (
    <>
      <path d="M11 9V5h10v4" fill="none" strokeWidth="3"/>
      <path fill="#c5784b" d="M2 9h28v18H2z"/>
      <path fill="#ec9f64" d="M2 9h28v8H2z"/>
      <path d="M4 11h24" stroke="#ffd99c"/>
      <path fill="#fdd573" d="M14 15h4v6h-4z"/>
    </>
  ),
  about: (
    <>
      <path fill="#fdfbf5" d="M5 2h16l6 6v22H5z"/>
      <path fill="#91bbe7" d="M21 2v6h6"/>
      <path d="M9 13h13M9 17h14M9 21h9M9 25h5"/>
      <path stroke="#d65c45" d="M9 8h7"/>
    </>
  ),
  contact: (
    <>
      <path fill="#fdfaf0" d="M1 6h30v20H1z"/>
      <path fill="#bad5f6" d="M1 6l15 13L31 6z"/>
      <path d="M1 26l11-10m8 0 11 10"/>
    </>
  ),
}

export default function Icon({ name, size = 32 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32"
      stroke="#191915" strokeWidth="1.5" shapeRendering="crispEdges">
      {icons[name]}
    </svg>
  )
}
