/** A signal moving through the layers of IncidentLab. Decorative, local SVG. */
export function ProjectIllustration() {
  return (
    <svg viewBox="0 0 640 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="field" cy="40%" r="75%">
          <stop stopColor="#205953" />
          <stop offset="1" stopColor="#0b2829" />
        </radialGradient>
        <pattern id="grid" width="72" height="40" patternUnits="userSpaceOnUse" x="32" y="12">
          <path d="M0 0 72 40M0 40 72 0" fill="none" stroke="#92e7d0" strokeOpacity=".13" strokeWidth=".8" />
        </pattern>
        <linearGradient id="tile" x2="1" y2="1">
          <stop stopColor="#629d93" />
          <stop offset=".42" stopColor="#326b67" />
          <stop offset="1" stopColor="#113939" />
        </linearGradient>
        <linearGradient id="glass" x2="0.75" y2="1">
          <stop stopColor="#e6fff6" stopOpacity=".96" />
          <stop offset=".5" stopColor="#baf3df" stopOpacity=".86" />
          <stop offset="1" stopColor="#67b6a7" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#34766e" />
          <stop offset=".48" stopColor="#18413f" />
          <stop offset=".52" stopColor="#102d2f" />
          <stop offset="1" stopColor="#31665e" />
        </linearGradient>
        <linearGradient id="rim">
          <stop stopColor="#9ddfcc" />
          <stop offset=".44" stopColor="#57a89b" />
          <stop offset=".5" stopColor="#a8e7d5" />
          <stop offset=".56" stopColor="#448f87" />
          <stop offset="1" stopColor="#214b4c" />
        </linearGradient>
        <filter id="shine" x="-60%" y="-150%" width="220%" height="400%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <path id="plane" d="M-148 -6 -11 -82Q0 -88 11 -82L148 -6Q159 0 148 6L11 82Q0 88 -11 82L-148 6Q-159 0 -148 -6Z" />
        <path id="lip" d="M-153.5 0Q-153.5 3 -148 6L-11 82Q0 88 11 82L148 6Q153.5 3 153.5 0V15Q153.5 18 148 21L11 97Q0 103 -11 97L-148 21Q-153.5 18 -153.5 15Z" />
        <g id="server" stroke="#80cbb8" strokeWidth="1">
          <use href="#lip" fill="url(#edge)" strokeOpacity=".65" />
          <use href="#plane" fill="url(#tile)" />
          <use href="#plane" fill="none" transform="scale(.86)" strokeOpacity=".52" />
          <g transform="translate(-131 24) skewY(29)" stroke="#baffdf" strokeWidth="3" strokeLinecap="round">
            <path d="M0 0h9m8 0h3m8 0h3" />
          </g>
          <path d="M48 65l54 -30" strokeWidth="2" strokeOpacity=".7" />
        </g>
        <g id="node">
          <circle r="8" fill="#184442" stroke="#7ee1c2" strokeOpacity=".45" />
          <circle r="3" fill="#bfffe9" />
        </g>
      </defs>
      <rect width="640" height="424" fill="url(#field)" />
      <rect width="640" height="424" fill="url(#grid)" />
      <g fill="none" stroke="#84dbc4" strokeOpacity=".55" strokeWidth="1.25">
        <path d="M-40 132 68 192h72l108 60m144 0 108-60h72l108-60M-40 372l144-80h72l72-40m144 0 72 40h72l144 80" />
        <path d="M-40 112 86 182h72l108 60m108 0 108-60h72l126-70M-40 392l162-90h72l72-40m108 0 72 40h72l162 90" opacity=".45" />
        <path d="m104 32 216 120L536 32M104 392l216-120 216 120" strokeDasharray="3 5" />
      </g>
      <g transform="translate(320 278)">
        <use href="#plane" fill="#041714" y="34" filter="url(#shine)" />
        <use href="#server" />
        <use href="#plane" fill="#7dffcf" y="-25" opacity=".35" filter="url(#shine)" />
        <use href="#server" y="-66" />
        <use href="#plane" fill="#97ffe0" y="-87" opacity=".55" filter="url(#shine)" />
        <g transform="translate(0 -138)" stroke="#ddfff4">
          <use href="#lip" fill="url(#rim)" />
          <use href="#plane" fill="url(#glass)" strokeWidth="1.7" />
          <use href="#plane" transform="scale(.87)" fill="none" strokeOpacity=".72" />
          <path d="M-77 -1h35l20-27L5 30 25 -9l10 15h40" stroke="#145850" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </g>
      <use href="#node" x="68" y="192" />
      <use href="#node" x="536" y="292" />
      <use href="#node" x="500" y="192" />
      <use href="#node" x="176" y="292" />
    </svg>
  );
}
