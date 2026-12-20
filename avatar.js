// Original line-art avatar for Chayan, drawn as SVG strings.
// Tube trick: a thick ink stroke with a thinner paper stroke on top = clean outlined limbs.
(function(){
const INK='#1f1f1f', PAPER='#f7f6f3';
const tube=(d,w)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${PAPER}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const head=(blink)=>`
 <g class="av-head">
  <path d="M136 186 L136 216 M166 186 L166 216" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M100 134 C84 130 82 156 102 160" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M200 134 C216 130 218 156 198 160" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M98 112 C94 166 118 198 151 198 C184 198 206 166 203 112 Z" fill="${PAPER}"/><path d="M97 128 C98 170 120 198 151 198 C182 198 204 170 204 128" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M90 134 C76 84 104 46 150 44 C196 42 226 78 211 136 C206 116 198 104 188 97 C186 107 178 113 167 111 C171 101 167 92 161 88 C151 102 131 108 113 106 C109 116 101 124 90 134 Z" fill="${INK}"/>
  <path d="M138 50 C138 34 152 26 166 31 C158 35 155 41 157 48 Z" fill="${INK}"/>
  <path d="M118 126 Q129 120 139 125 M162 125 Q172 120 183 126" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g class="av-eyes"><ellipse cx="130" cy="142" rx="5.2" ry="7.5" fill="${INK}"/><ellipse cx="172" cy="142" rx="5.2" ry="7.5" fill="${INK}"/></g>
  <path d="M152 150 Q146 163 155 163" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M133 174 Q151 188 169 174" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g>`;
const shirt=`<path d="M136 210 C108 214 84 226 72 254 L60 360 L242 360 L230 254 C218 226 194 214 166 210" fill="${PAPER}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M136 211 Q151 228 166 211" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M96 290 L98 360 M206 290 L204 360" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
// waving: his left hand (viewer right) raised
const wave=`<svg viewBox="40 0 300 360" class="av av-wave" aria-hidden="true">
  ${shirt}
  <g class="av-arm">
   ${tube('M222 246 C238 214 250 178 254 140',24)}
   <g class="av-hand">
    ${tube('M246 136 C242 118 240 104 241 92',9)}
    ${tube('M254 132 C254 112 254 96 256 82',9)}
    ${tube('M262 134 C266 116 268 102 271 90',9)}
    ${tube('M268 142 C276 130 282 120 288 112',8)}
    ${tube('M244 146 C234 136 226 128 220 116',8)}
    <path d="M240 150 C236 136 244 124 256 124 C268 124 274 136 270 150 C266 160 246 160 240 150 Z" fill="${PAPER}"/>
   </g>
  </g>
  ${head()}
 </svg>`;
// pointing to the right
const point=`<svg viewBox="40 0 320 360" class="av av-point" aria-hidden="true">
  ${shirt}
  ${tube('M214 248 C246 250 276 248 306 244',24)}
  ${tube('M306 238 C320 236 334 234 348 233',8)}
  <path d="M296 230 C318 226 324 254 304 258 C292 260 288 236 296 230 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M302 246 L312 245 M300 253 L310 252" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  ${head()}
 </svg>`;
const face=`<svg viewBox="70 20 160 220" class="av av-face" aria-hidden="true">
  <path d="M108 236 C112 222 124 214 136 212 M166 212 C178 214 190 222 194 236" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  ${head()}
 </svg>`;
// thinking, hand on chin
const think=`<svg viewBox="40 0 300 360" class="av av-think" aria-hidden="true">
  ${shirt}
  ${head()}
  ${tube('M88 262 C100 236 116 214 128 200',20)}
  <path d="M118 186 C134 178 150 190 142 204 C136 214 118 212 116 200 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <text x="216" y="70" font-family="Gochi Hand, cursive" font-size="34" fill="${INK}">?</text>
  <text x="236" y="46" font-family="Gochi Hand, cursive" font-size="26" fill="${INK}">?</text>
 </svg>`;
window.AV={wave,point,face,think};
})();
