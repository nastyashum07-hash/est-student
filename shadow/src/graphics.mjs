import { writeFile } from "node:fs/promises";

const assets = new URL("../dist/assets/", import.meta.url);
const ink = "#150f18";
const bone = "#ffebca";
const fire = "#ff5015";
const iris = "#9c45ba";

function vector(name, viewBox, body) {
  return writeFile(
    new URL(`${name}.svg`, assets),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${body}</svg>`,
  );
}

// The wordmark is original lettering. Keep its angles intact at all scales.
const lettering = `<path d="M1 1H39V32L29 8H18V51L30 39V61L24 56L18 62V105H29L39 78V112H0L6 104V64L0 57L6 51V9Z
 M55 1H72L82 12V28L70 41V12L66 8H62L58 12V50L64 57L58 64V101L63 106H66L70 102V75L82 87V101L72 112H55L46 102V64L40 57L46 50V11Z
 M87 1H131V33L119 8H115V50L121 57L115 64V104L122 112H96L103 104V64L97 57L103 50V8H99L87 33Z"/>
 <path fill-rule="evenodd" d="M132 1H157L151 9V50L157 57H168L181 71V100L170 112H132L139 104V64L133 57L139 50V9ZM151 64V105H164L169 99V74L160 64Z"/>`;
const marks = '<path d="M188 94l8-12 8 12-8 12ZM208 94l8-12 8 12-8 12Z"/>';
const human = `<path d="M63 481l-1-12-7-8 2-14 10-7h14l10 10-1 9 5 5-7 4-2 9-9 2 4 9 19 7 20-16 7-14 8 1 1 8-6 7-22 28-11 1-17-4-1 33 8 34 8 29 18 7-1 5H79l-4-11-13-41-17 26-9 15 13 9-5 5-27-5-2-8 15-32 15-37 1-28-14 21-4 9-7 2-3-7 7-21 10-22 15-13Z"/>
 <path d="M106 459H155L149 468H113Z"/><path fill="${bone}" d="M111 455l6-8 8-4 4-5 11 5 4 6 6 6Zm15-24-11-14 12-5Zm8 0 7-23 10 5Zm5 3 19-12 3 9Z"/>`;
const wolf = `<path d="M23 609Q261 621 417 480L378 491 455 414 397 443 477 355 445 370 496 288 451 255 417 263 344 375 246 434 287 391 344 242 313 273 317 243 161 375 111 401 94 385 246 232 281 196Q310 64 375 4L343 160 371 121 455 0 402 160 493 44 472 93Q521 57 555 57L501 109 589 90 531 133Q587 129 620 153L563 163 630 202 578 198Q624 233 638 279L601 252 625 326 601 302Q634 445 548 549L578 539Q467 657 26 619Z"/>
 <path d="M494 208l-28 97-62 4-37 36-4 26 26 14-9-27 21-18-8 32 30 18-14-26 13-27 3 29 29 8-16-18 2-23 59 6 49-96ZM533 329l-97 94-22 45-52 18-12 35 17 22 1-34 25-11-13 30 23 22-4-29 17-26-1 31 26 7-11-20 1-32 28-29 65-19Z"/>
 <path fill="${bone}" d="M133 381l23-14-6 33Zm27-19 31-23-8 42Zm38-29 31-26-6 45Zm37-31 31-27-7 46Zm39-32 34-28-11 47Zm9 131-28 15 2-34Zm8-20 13-27-35-16Zm19-36 12-31-34-10Z"/>
 <circle fill="${bone}" cx="279" cy="215" r="8"/>`;
const raven = `<path d="M26 610Q413 614 465 422L487 369 441 425 457 353 397 399 422 332Q360 320 301 348L381 269 146 403 99 423 168 324 274 230Q325 185 404 169L470 93 454 142 563 27 540 102 646 54 575 139 635 138 569 199 650 219 579 246 664 282 598 303 641 351 603 358 614 438 584 415Q519 638 29 620Z"/>
 <path d="M324 180l-42-97 64 36 7-103 40 95 39-48-17 89Z"/>
 <path fill="${iris}" d="M127 410l154-115-16 27 65-22-133 94 34-33-45 24 33-37Z"/>
 <path fill="${bone}" d="M322 226l26 7-22 14-20-4Z"/>`;
const hedgehog = `<path d="M21 610Q489 610 513 441L485 460 498 388 462 418Q439 337 365 345L354 391 308 438 249 416 146 423 211 335 184 338 202 290 152 307 174 267 119 277 151 230 82 245 137 190 49 181 131 149 77 110 175 110 140 51 228 88 209 23 291 75 304 2 360 70 385 4 424 87 470 26 480 105 552 54 544 141 607 119 571 188 644 178 604 242 654 253 621 298 658 340 617 340 654 412 604 400 630 463 578 449Q555 656 22 619Z"/>
 <path fill="${bone}" d="M250 315l37-92 3 48 44-86-3 62 68-72-38 83 63-31-68 78 7-39-45 47 5-35Zm103 27 50-42-1 19 39-34-10 42 39-12-35 48Z"/>
 <path fill="${iris}" d="M223 383l12-27 33-7-19 28Z"/>`;

export async function graphics() {
  const designs = { wolf, raven, hedgehog };
  await Promise.all([
    vector("logo", "0 0 225 114", `<g fill="${fire}">${lettering}${marks}</g>`),
    vector(
      "logo-dark",
      "0 0 225 114",
      `<g fill="${ink}">${lettering}${marks}</g>`,
    ),
    vector(
      "sign",
      "0 0 46 46",
      `<path fill="${fire}" d="M0 23 11 5 22 23 11 41ZM24 23 35 5 46 23 35 41Z"/>`,
    ),
    vector(
      "pattern",
      "0 0 680 180",
      `<defs><pattern id="thorns" width="136" height="90" patternUnits="userSpaceOnUse"><path fill="${iris}" d="M0 45 34 0 33 26 70 5 22 69 37 40ZM68 90 102 45 101 71 136 50 90 114 105 85Z"/><path fill="${fire}" d="M70 45 81 29 92 45 81 61Z"/></pattern></defs><path fill="url(#thorns)" d="M0 0H680V180H0Z"/>`,
    ),
    ...Object.entries(designs).map(([name, paths]) =>
      vector(name, "0 -6 665 650", `<g fill="${ink}">${paths}${human}</g>`),
    ),
  ]);
}
