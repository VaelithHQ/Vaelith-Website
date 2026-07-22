'use client';

import { useEffect, useRef } from 'react';

/**
 * Animated custom cursor — a JS-driven follower, not a native OS cursor.
 * Native `cursor: url()` cannot animate (browsers rasterize it once), so
 * this renders a real DOM element that tracks the pointer, with a slow
 * breathing pulse and a quick scale-down on click for tactile feedback.
 * Only active on fine-pointer (mouse) devices — see globals.css for the
 * matching `@media (pointer: fine) { cursor: none }` rule.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const el = dotRef.current;
    if (!el) return;

    el.style.opacity = '1';

    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    const onDown = () => el.classList.add('cursor-active');
    const onUp = () => el.classList.remove('cursor-active');
    const onLeave = () => { el.style.opacity = '0'; };
    const onEnter = () => { el.style.opacity = '1'; };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[999] opacity-0"
    >
      <svg
        className="cursor-pulse h-6 w-6 drop-shadow-[0_0_10px_rgba(215,222,230,0.55)]"
        viewBox="0 0 394.419020 344.000000"
        fill="#d7dee6"
      >
        <g transform="translate(-28.500000,373.000000) scale(0.100000,-0.100000)">
        <path d="M1030 3725 c0 -3 33 -67 74 -143 40 -75 102 -193 138 -262 60 -113
165 -313 445 -845 53 -99 120 -227 151 -285 30 -58 69 -132 87 -165 44 -82 95
-179 370 -705 131 -250 241 -461 245 -469 7 -14 27 20 164 281 l67 127 -17 33
c-9 18 -40 76 -69 128 -29 52 -153 284 -275 515 -123 231 -248 467 -280 525
-31 58 -81 150 -110 205 -117 222 -265 495 -311 576 -27 48 -49 91 -49 98 0 8
140 11 523 11 l522 0 97 184 c54 102 98 187 98 190 0 4 -421 6 -935 6 -514 0
-935 -2 -935 -5z" />
        <path d="M3025 3678 c-15 -29 -96 -183 -180 -343 -83 -159 -203 -389 -265
-510 -63 -121 -144 -278 -182 -349 -40 -77 -64 -134 -59 -140 4 -6 32 -56 61
-111 126 -240 153 -286 160 -278 4 4 44 80 90 168 45 88 116 224 156 303 176
340 227 438 324 627 57 110 117 227 135 260 18 33 56 105 85 160 29 55 70 133
91 172 22 40 39 77 39 83 0 6 -77 10 -214 10 l-214 0 -27 -52z" />
        <path d="M500 3361 c118 -49 330 -138 470 -198 140 -61 256 -109 258 -108 1 1
-44 90 -100 198 l-103 196 -370 0 -370 0 215 -88z" />
        <path d="M3393 3258 c-54 -106 -99 -196 -101 -201 -2 -4 18 2 45 14 56 25 388
164 683 286 113 47 207 87 209 89 2 2 -163 4 -367 4 l-372 0 -97 -192z" />
        <path d="M386 3213 c12 -10 148 -118 302 -241 l280 -222 197 -378 c109 -207
235 -447 280 -532 45 -85 121 -231 170 -325 48 -93 100 -192 115 -220 15 -27
62 -117 105 -200 43 -82 119 -229 170 -325 50 -96 127 -244 170 -327 43 -84
82 -153 86 -153 8 0 209 392 209 408 0 5 -22 49 -48 98 -27 49 -88 166 -137
259 -102 197 -297 568 -535 1015 -92 173 -200 378 -240 455 -41 77 -88 164
-105 193 l-30 53 -205 93 c-260 118 -267 121 -500 229 -275 127 -310 141 -284
120z" />
        <path d="M3630 2989 c-267 -121 -490 -226 -497 -232 -18 -19 -137 -247 -401
-769 l-99 -197 101 -191 c55 -104 104 -190 107 -190 4 0 75 132 159 293 247
473 262 502 270 512 4 6 53 100 110 210 56 110 118 228 137 263 36 66 20 52
461 401 122 97 152 122 140 121 -2 -1 -221 -100 -488 -221z" />
        </g>
      </svg>
    </div>
  );
}
