import { HURUF, ALPHABET } from "./data.js";
import { TIPS_HURUF, TIPS_ALPHABET } from "./tips.js";
import { LOGO_B64 } from "./logo.js";

// PREVIEW/DEMO DEPLOYMENT — grid still shows all 26 letters (looks like the
// full product), but only letters listed in ACTIVE_LETTERS are clickable;
// the rest render dimmed and disabled. Set ACTIVE_LETTERS to null to make
// every letter active again (i.e. turn this back into the full site).
const LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
const FIRST_L = LETTERS[0];
const LAST_L = LETTERS[LETTERS.length - 1];
const PREVIEW_LABEL = "Versi Contoh";
const ACTIVE_LETTERS = new Set(["a", "b", "m", "q", "w"]);
function isActive(letter) { return !ACTIVE_LETTERS || ACTIVE_LETTERS.has(letter); }
function activeList() { return ACTIVE_LETTERS ? LETTERS.filter(isActive) : LETTERS; }
const TOTAL_LETTERS = ACTIVE_LETTERS ? activeList().length : LETTERS.length;

const SETS = {
  h: {
    key: "h",
    label: "Huruf",
    segmentTag: "Flashcard Huruf",
    data: HURUF,
    tips: TIPS_HURUF,
    audioDir: "h",
    certEyebrow: "Sertifikat Pencapaian",
    certTitle: `${TOTAL_LETTERS} Huruf Terlewati!`,
    certBody:
      `yang telah dengan sabar dan semangat menjelajahi seluruh ${TOTAL_LETTERS} huruf, dari ${FIRST_L.toUpperCase()}${FIRST_L} sampai ${LAST_L.toUpperCase()}${LAST_L}, bersama Ayah Ibu.`,
  },
  e: {
    key: "e",
    label: "Alphabet",
    segmentTag: "Flashcard Alphabet",
    data: ALPHABET,
    tips: TIPS_ALPHABET,
    audioDir: "e",
    certEyebrow: "Certificate of Achievement",
    certTitle: `${TOTAL_LETTERS} Letters Completed!`,
    certBody:
      `yang telah dengan sabar dan semangat menjelajahi seluruh ${TOTAL_LETTERS} huruf Alphabet, dari ${FIRST_L.toUpperCase()}${FIRST_L} sampai ${LAST_L.toUpperCase()}${LAST_L}, bersama Ayah Ibu.`,
  },
};

// ---------- shared styles ----------
function baseStyles() {
  return `
  @import url('https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Quicksand:wght@500;600;700&display=swap');
  :root{
    --cream:#FDF6EC; --cream-deep:#F7EBDA; --brown:#8C6A46;
    --terracotta:#C17A4E; --dustyblue:#6C8FA3; --sage:#7A9E7E; --ink:#4A3B2A;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  body{
    background:var(--cream);
    background-image:
      radial-gradient(circle at 12% 8%, rgba(122,158,126,.07) 0, transparent 42%),
      radial-gradient(circle at 88% 92%, rgba(193,122,78,.08) 0, transparent 42%);
    color:var(--ink); font-family:'Quicksand',sans-serif;
    min-height:100vh; display:flex; flex-direction:column; align-items:center;
  }
  a{ -webkit-tap-highlight-color:transparent; }
  button:focus-visible, a:focus-visible{
    outline:2.5px solid var(--dustyblue); outline-offset:3px; border-radius:8px;
  }
  @media (prefers-reduced-motion: reduce){
    *{ animation-duration:.001s !important; animation-iteration-count:1 !important; transition-duration:.001s !important; }
  }
  @media print{ .brandbar, .noprint{ display:none !important; } }

  .titlefont{ font-family:'Andika',sans-serif; font-weight:700; }

  .brandbar{ width:100%; display:flex; flex-direction:column; align-items:center; padding:22px 16px 0; }
  .brandlogo{ height:110px; width:auto; }
  .segmenttag{ margin-top:2px; font-family:'Andika',sans-serif; font-weight:700; font-size:1.5rem; color:var(--terracotta); text-align:center; }
  .previewbadge{ margin-top:4px; background:var(--terracotta); color:#fff; font-size:.68rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; padding:3px 12px; border-radius:999px; }

  .stage{ width:100%; max-width:420px; padding:14px 24px 40px; display:flex; flex-direction:column; align-items:center; text-align:center; }
  .navrow{ display:flex; align-items:center; justify-content:center; gap:14px; margin-bottom:22px; }
  .navbtn{ width:34px; height:34px; border-radius:50%; border:1.5px solid var(--dustyblue); background:transparent; color:var(--dustyblue); display:flex; align-items:center; justify-content:center; text-decoration:none; flex-shrink:0; }
  .navbtn:hover{ background:var(--dustyblue); color:#fff; }
  .navbtn svg{ width:16px; height:16px; }
  .badge{ background:var(--dustyblue); color:#fff; font-weight:700; font-size:.75rem; letter-spacing:.05em; padding:6px 16px; border-radius:999px; white-space:nowrap; }

  .tracebox{ position:relative; width:100%; height:96px; margin-bottom:2px; text-align:center; }
  .tracebox i{ position:absolute; left:30%; right:30%; display:block; border:none; }
  .tracebox i.base{ top:90px; border-top:2px solid var(--terracotta); opacity:.55; }
  .letterpair{ position:absolute; left:0; right:0; bottom:6px; font-size:4.2rem; line-height:1; color:var(--ink); margin:0; text-align:center; }
  .word{ font-size:2.1rem; color:var(--terracotta); margin:0 0 4px; text-align:center; }
  .syllable{ font-family:'Quicksand',sans-serif; font-weight:600; color:var(--sage); font-size:1.05rem; letter-spacing:.03em; margin:0 0 30px; text-align:center; }

  .soundstage{ position:relative; width:180px; height:180px; display:flex; align-items:center; justify-content:center; margin-bottom:26px; }
  .ripple{ position:absolute; border-radius:50%; border:2px solid var(--terracotta); opacity:0; }
  .soundstage.playing .ripple{ animation:ripple 1.6s ease-out infinite; }
  .ripple:nth-child(1){ animation-delay:0s; } .ripple:nth-child(2){ animation-delay:.5s; } .ripple:nth-child(3){ animation-delay:1s; }
  @keyframes ripple{ 0%{ width:70px; height:70px; opacity:.55; } 100%{ width:180px; height:180px; opacity:0; } }
  .playbtn{ position:relative; z-index:2; width:74px; height:74px; border-radius:50%; background:var(--terracotta); border:none; color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 6px 16px rgba(193,122,78,.35); transition:transform .15s ease; }
  .playbtn:active{ transform:scale(.94); }
  .playbtn svg{ width:26px; height:26px; }

  .replayrow{ display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-bottom:8px; }
  .chip{ border:1.5px solid var(--sage); color:var(--sage); background:transparent; font-family:'Quicksand',sans-serif; font-weight:600; font-size:.8rem; padding:7px 14px; border-radius:999px; cursor:pointer; white-space:nowrap; }
  .chip.active{ background:var(--sage); color:#fff; }
  .chip.variant{ font-size:.72rem; padding:5px 12px; border-color:var(--dustyblue); color:var(--dustyblue); }
  .chip.variant.active{ background:var(--dustyblue); color:#fff; }
  .variantrow{ margin-top:-4px; }
  .status{ font-size:.8rem; color:var(--brown); opacity:.75; min-height:1.2em; margin-top:10px; }

  .tipcard{ margin-top:30px; width:100%; max-width:340px; background:var(--cream-deep); border:1px solid #EADFC9; border-radius:16px; padding:4px 18px 6px; text-align:left; }
  .tiprow{ display:flex; gap:10px; padding:12px 0; align-items:flex-start; }
  .tiprow + .tiprow{ border-top:1px dashed #E3D5BC; }
  .tipicon{ flex-shrink:0; width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:.9rem; margin-top:1px; }
  .tiprow.activity .tipicon{ background:rgba(108,143,163,.18); }
  .tiprow.value .tipicon{ background:rgba(122,158,126,.2); }
  .tiplabel{ font-size:.68rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; margin:0 0 2px; }
  .tiprow.activity .tiplabel{ color:var(--dustyblue); }
  .tiprow.value .tiplabel{ color:var(--sage); }
  .tiptext{ font-size:.85rem; line-height:1.5; color:var(--ink); margin:0; }

  .backlink{ margin-top:26px; font-size:.85rem; color:var(--dustyblue); text-decoration:none; border-bottom:1px dashed var(--dustyblue); }
  .funnel{ margin-top:30px; font-size:.78rem; color:var(--brown); opacity:.75; text-align:center; line-height:1.6; }
  .funnel a{ color:var(--terracotta); font-weight:600; text-decoration:none; border-bottom:1px dashed var(--terracotta); }

  .grid{ width:100%; max-width:760px; padding:6px 20px 60px; }
  .grid h1{ font-size:2.3rem; color:var(--terracotta); text-align:center; margin:8px 0 2px; }
  .grid p.sub{ text-align:center; color:var(--brown); opacity:.8; font-size:.9rem; max-width:420px; margin:0 auto 18px; line-height:1.55; }
  .guidelink{ display:block; text-align:center; max-width:320px; margin:0 auto 22px; padding:10px 18px; background:var(--sage); color:var(--cream); border-radius:999px; font-size:.85rem; font-weight:600; text-decoration:none; }
  .guidelink:hover{ opacity:.9; }

  .panduanpage{ max-width:560px; margin:0 auto; padding:0 20px 40px; }
  .panduanpage h1{ font-size:2.4rem; color:var(--terracotta); text-align:center; margin:8px 0 4px; }
  .panduanpage .backlink{ display:block; text-align:center; margin-bottom:24px; }
  .panduanpage section{ margin-bottom:28px; }
  .panduanpage h2{ font-size:1.5rem; color:var(--brown); margin:0 0 12px; }
  .panduanpage p{ font-size:.92rem; line-height:1.7; color:var(--brown); margin:0 0 14px; }
  .keunggulanlist{ display:flex; flex-direction:column; gap:12px; }
  .keunggulanitem{ display:flex; gap:12px; align-items:flex-start; background:var(--cream-deep); border-radius:12px; padding:12px 14px; }
  .keunggulanitem .ic{ font-size:1.3rem; flex-shrink:0; }
  .keunggulanitem .tx{ font-size:.85rem; line-height:1.5; color:var(--brown); }
  .keunggulanitem .tx b{ color:var(--ink); }
  .steplist{ display:flex; flex-direction:column; gap:16px; margin-bottom:18px; }
  .stepitem{ display:flex; gap:14px; align-items:flex-start; }
  .stepitem .num{ width:30px; height:30px; border-radius:50%; background:var(--sage); color:var(--cream); font-weight:700; font-size:.95rem; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .stepitem .stepbody b{ display:block; color:var(--ink); font-size:.95rem; margin-bottom:3px; }
  .stepitem .stepbody p{ margin:0; font-size:.85rem; }
  .altlist{ display:flex; flex-direction:column; gap:10px; }
  .altitem{ background:var(--cream-deep); border-radius:12px; padding:12px 14px; }
  .altitem b{ display:block; color:var(--terracotta); font-size:.88rem; margin-bottom:3px; }
  .altitem span{ font-size:.83rem; color:var(--brown); line-height:1.5; }

  .progresswrap{ max-width:420px; margin:0 auto 30px; }
  .progresstext{ text-align:center; font-size:.78rem; font-weight:600; color:var(--sage); margin-bottom:6px; }
  .progressbar{ height:8px; border-radius:999px; background:#EADFC9; overflow:hidden; }
  .progressfill{ height:100%; background:var(--sage); border-radius:999px; transition:width .3s ease; width:0%; }
  .completebanner{ display:none; max-width:420px; margin:0 auto 30px; background:var(--sage); color:#fff; border-radius:16px; padding:16px 20px; text-align:center; font-size:.88rem; line-height:1.5; }
  .completebanner a{ display:inline-block; margin-top:10px; background:#fff; color:var(--sage); font-weight:700; text-decoration:none; padding:8px 18px; border-radius:999px; font-size:.8rem; }

  .cards{ display:grid; grid-template-columns:repeat(auto-fill,minmax(120px,1fr)); gap:12px; }
  .cardlink{ position:relative; background:var(--cream-deep); border:1.5px solid #EADFC9; border-radius:14px; padding:14px 8px; text-align:center; text-decoration:none; color:var(--ink); transition:transform .12s ease, border-color .12s ease, box-shadow .12s ease; }
  .cardlink:hover{ transform:translateY(-2px); border-color:var(--terracotta); box-shadow:0 6px 14px rgba(140,106,70,.12); }
  .cardlink .num{ font-size:.7rem; color:var(--dustyblue); font-weight:600; }
  .cardlink .lp{ font-size:1.6rem; margin:2px 0; }
  .cardlink .w{ font-size:.78rem; color:var(--brown); }
  .cardlink .check{ display:none; position:absolute; top:6px; right:8px; width:16px; height:16px; border-radius:50%; background:var(--sage); color:#fff; align-items:center; justify-content:center; font-size:.6rem; }
  .cardlink.done .check{ display:flex; }
  .cardlink.locked{ opacity:.4; cursor:default; pointer-events:none; }
  .cardlink.locked .lock{ position:absolute; top:6px; right:8px; font-size:.75rem; }

  .footnote{ text-align:center; font-size:.75rem; color:var(--brown); opacity:.65; margin-top:36px; line-height:1.6; }

  .cert{ width:100%; max-width:640px; padding:20px; }
  .certcard{ position:relative; background:#FFFFFF; border:2px solid var(--terracotta); outline:1px dashed var(--sage); outline-offset:-10px; border-radius:22px; padding:40px 32px 34px; text-align:center; overflow:hidden; }
  .certconfetti{ position:absolute; border-radius:50%; }
  .certcorner{ position:absolute; width:34px; height:34px; opacity:.55; }
  .certcorner.tl{ top:14px; left:14px; } .certcorner.tr{ top:14px; right:14px; transform:scaleX(-1); }
  .certcorner.bl{ bottom:14px; left:14px; transform:scaleY(-1); } .certcorner.br{ bottom:14px; right:14px; transform:scale(-1,-1); }
  .certlogo{ height:52px; width:auto; margin:0 auto 14px; display:block; }
  .certbadge{ width:56px; height:56px; margin:0 auto 8px; display:block; }
  .cert .eyebrow{ font-size:.72rem; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:var(--dustyblue); margin:0 0 6px; }
  .cert h1{ font-size:2rem; color:var(--terracotta); margin:0 0 10px; }
  .cert p{ font-size:.9rem; line-height:1.6; color:var(--brown); margin:0 0 10px; }
  .certname{ font-size:1.5rem; color:var(--ink); text-align:center; border:none; border-bottom:2px dashed var(--sage); background:transparent; padding:4px 10px 8px; margin:6px 0 14px; width:80%; max-width:320px; }
  .certname:focus{ outline:none; border-color:var(--terracotta); }
  .certdate{ font-size:.8rem; color:var(--brown); opacity:.75; margin-bottom:18px; }
  .certalphabet{ display:flex; flex-wrap:wrap; justify-content:center; gap:5px; max-width:420px; margin:0 auto 20px; }
  .certalphabet span{ width:20px; height:20px; border-radius:50%; background:var(--cream-deep); color:var(--sage); font-size:.62rem; font-weight:700; display:flex; align-items:center; justify-content:center; }
  .certactions{ margin-top:8px; }
  .printbtn{ background:var(--terracotta); color:#fff; border:none; font-family:'Quicksand',sans-serif; font-weight:700; font-size:.85rem; padding:11px 22px; border-radius:999px; cursor:pointer; }
  .certlockmsg{ max-width:420px; margin:0 auto; text-align:center; background:var(--cream-deep); border-radius:16px; padding:20px; font-size:.88rem; line-height:1.6; color:var(--brown); }

  @media (max-width: 480px){
    .brandbar{ padding:10px 16px 0; }
    .brandlogo{ height:52px; }
    .segmenttag{ font-size:1rem; margin-top:0; }
    .stage{ padding:6px 24px 10px; }
    .navrow{ margin-bottom:46px; }
    .navbtn{ width:26px; height:26px; }
    .tracebox{ height:64px; margin-bottom:16px; }
    .tracebox i.base{ top:60px; }
    .letterpair{ font-size:3rem; bottom:4px; }
    .word{ font-size:1.3rem; margin-bottom:2px; }
    .syllable{ font-size:.82rem; margin-bottom:22px; }
    .soundstage{ width:60px; height:60px; margin-bottom:4px; }
    .playbtn{ width:36px; height:36px; }
    .playbtn svg{ width:14px; height:14px; }
    @keyframes ripple{ 0%{ width:24px; height:24px; opacity:.55; } 100%{ width:60px; height:60px; opacity:0; } }
    .replayrow{ margin-bottom:2px; }
    .status{ margin-top:2px; min-height:1em; }
    .tipcard{ margin-top:4px; padding:2px 14px 3px; }
    .tiprow{ padding:5px 0; }
    .backlink{ margin-top:8px; }
  }
  `;
}

function svgPlay() { return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`; }
function svgPause() { return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>`; }
function svgArrow(dir) {
  const d = dir === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6";
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
}

function pageShell({ title, description, setInfo, bodyHtml, extraScript = "" }) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Tumbuh Tuntun · ${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#FDF6EC">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%23FDF6EC'/%3E%3Cpath d='M32 50C32 50 14 40 14 24C14 15 21 10 28 13C24 17 22 23 24 30C27 20 34 14 44 14C44 26 38 36 28 40C31 42 33 45 32 50Z' fill='%237A9E7E'/%3E%3C/svg%3E">
<style>${baseStyles()}</style>
</head>
<body>
<div class="brandbar">
  <img class="brandlogo" src="data:image/png;base64,${LOGO_B64}" alt="Tumbuh Tuntun">
  ${setInfo ? `<span class="segmenttag">${setInfo.segmentTag}</span>` : ""}
  ${PREVIEW_LABEL ? `<span class="previewbadge">${PREVIEW_LABEL}</span>` : ""}
</div>
${bodyHtml}
${extraScript ? `<script>${extraScript}</script>` : ""}
</body>
</html>`;
}

// ---------- progress helper (shared client-side script) ----------
function progressKey(setKey) { return `tt_progress_${setKey}`; }

// ---------- grid page ----------
function renderGridPage(setKey) {
  const setInfo = SETS[setKey];
  const cardsHtml = LETTERS.map((l, i) => {
    const entry = setInfo.data[l];
    const n = i + 1;
    if (!isActive(l)) {
      return `
      <div class="cardlink locked" aria-disabled="true">
        <span class="lock">🔒</span>
        <div class="num">${String(n).padStart(2, "0")}</div>
        <div class="lp titlefont">${l.toUpperCase()}${l}</div>
        <div class="w">${entry.word}</div>
      </div>`;
    }
    return `
    <a class="cardlink" href="/${setKey}/${l}/" data-letter="${l}">
      <span class="check">✓</span>
      <div class="num">${String(n).padStart(2, "0")}</div>
      <div class="lp titlefont">${l.toUpperCase()}${l}</div>
      <div class="w">${entry.word}</div>
    </a>`;
  }).join("");

  const total = activeList().length;

  const body = `
  <div class="grid">
    <h1 class="titlefont">${setInfo.label} A–Z</h1>
    <p class="sub">${ACTIVE_LETTERS
      ? `Ini pratinjau ${setInfo.label} Tumbuh Tuntun — coba ${total} kartu yang aktif di bawah untuk merasakan pengalamannya. Kartu lain akan terbuka di produk lengkap.`
      : `Dengarkan bunyi huruf dan kata untuk ${TOTAL_LETTERS} kartu flashcard ${setInfo.label} — pindai QR di kartu fisik, atau pilih langsung dari daftar di bawah.`}</p>
    <a class="guidelink" href="/${setKey}/panduan/">Panduan Lengkap untuk Ayah Ibu</a>
    <div class="progresswrap">
      <div class="progresstext" id="progressText">0 / ${total} huruf dijelajahi</div>
      <div class="progressbar"><div class="progressfill" id="progressFill"></div></div>
    </div>
    <div class="completebanner" id="completeBanner">
      Semua ${total} huruf sudah dijelajahi! Ambil sertifikat pencapaian sebagai kenang-kenangan.
      <a href="/${setKey}/sertifikat/">Lihat Sertifikat</a>
    </div>
    <div class="cards">${cardsHtml}</div>
    <div class="footnote">
      Konten &amp; aktivitas Tumbuh Tuntun lainnya ada di
      <a href="https://instagram.com/tumbuhtuntun" target="_blank" rel="noopener" style="color:var(--terracotta);">@tumbuhtuntun</a>
    </div>
  </div>`;

  const script = `
  (function(){
    var key = ${JSON.stringify(progressKey(setKey))};
    var TOTAL = ${total};
    var progress = {};
    try { progress = JSON.parse(localStorage.getItem(key)) || {}; } catch(e){}
    var done = Object.keys(progress).length;
    document.querySelectorAll('.cardlink').forEach(function(el){
      if (progress[el.dataset.letter]) el.classList.add('done');
    });
    document.getElementById('progressText').textContent = done + ' / ' + TOTAL + ' huruf dijelajahi';
    document.getElementById('progressFill').style.width = Math.round((done/TOTAL)*100) + '%';
    if (done >= TOTAL) document.getElementById('completeBanner').style.display = 'block';
  })();`;

  return pageShell({
    title: `${setInfo.label} Audio`,
    description: `Dengarkan pengucapan ${TOTAL_LETTERS} kartu flashcard ${setInfo.label} Tumbuh Tuntun — pindai QR di kartu fisik.`,
    setInfo,
    bodyHtml: body,
    extraScript: script,
  });
}

// ---------- card detail page ----------
function renderCardPage(setKey, letter) {
  const setInfo = SETS[setKey];
  if (!isActive(letter)) {
    // Direct visit to a locked letter's URL (e.g. typed manually) — bounce
    // back to the grid instead of rendering a card that shouldn't be reachable.
    return null;
  }
  const entry = setInfo.data[letter];
  const nav = activeList();
  const idx = nav.indexOf(letter);
  const prev = nav[(idx - 1 + nav.length) % nav.length];
  const next = nav[(idx + 1) % nav.length];
  const gridIdx = LETTERS.indexOf(letter);
  const tip = setInfo.tips[letter];

  const players = [
    { id: "bunyi", label: "Bunyi Huruf", file: entry.audioBunyiHuruf, variants: entry.audioBunyiHurufVariants },
    ...(entry.audioSukuKata ? [{ id: "suku", label: "Suku Kata", file: entry.audioSukuKata }] : []),
    { id: "kata", label: "Kata", file: entry.audioKata },
  ];

  const chipsHtml = players
    .map((p, i) => `<button class="chip${i === 0 ? " active" : ""}" data-mode="${p.id}">${p.label}</button>`)
    .join("");

  const variantEntry = players.find((p) => p.variants);
  const variantHtml = variantEntry
    ? `<div class="replayrow variantrow" id="variantRow" style="display:none;">
        ${variantEntry.variants
          .map(
            (v, i) =>
              `<button class="chip variant${i === 0 ? " active" : ""}" data-variant-file="/audio/${setInfo.audioDir}/${v.file}">${v.label}</button>`
          )
          .join("")}
      </div>`
    : "";

  const tipHtml = tip
    ? `<div class="tipcard">
        ${tip.activityText ? `<div class="tiprow activity">
          <div class="tipicon">🌱</div>
          <div><p class="tiplabel">${tip.activityLabel}</p><p class="tiptext">${tip.activityText}</p></div>
        </div>` : ""}
        ${tip.valueText ? `<div class="tiprow value">
          <div class="tipicon">✨</div>
          <div><p class="tiplabel">${tip.valueLabel}</p><p class="tiptext">${tip.valueText}</p></div>
        </div>` : ""}
      </div>`
    : "";

  const body = `
  <div class="stage">
    <div class="navrow">
      <a class="navbtn" href="/${setKey}/${prev}/" aria-label="Huruf sebelumnya">${svgArrow("left")}</a>
      <span class="badge">${ACTIVE_LETTERS ? `Huruf ${String(gridIdx + 1).padStart(2, "0")} · Contoh` : `${String(gridIdx + 1).padStart(2, "0")} / ${String(LETTERS.length).padStart(2, "0")}`}</span>
      <a class="navbtn" href="/${setKey}/${next}/" aria-label="Huruf berikutnya">${svgArrow("right")}</a>
    </div>

    <div class="tracebox">
      <i class="base"></i>
      <p class="letterpair titlefont">${letter.toUpperCase()}${letter}</p>
    </div>
    <p class="word titlefont">${entry.word}</p>
    <p class="syllable">${entry.syllable ? entry.syllable : `Kartu ${setInfo.label} · Tumbuh Tuntun`}</p>

    <div class="soundstage" id="soundstage">
      <span class="ripple"></span><span class="ripple"></span><span class="ripple"></span>
      <button class="playbtn" id="playBtn" aria-label="Putar audio">
        <span id="playIcon">${svgPlay()}</span>
        <span id="pauseIcon" style="display:none;">${svgPause()}</span>
      </button>
    </div>

    <div class="replayrow" id="modeRow">${chipsHtml}</div>
    ${variantHtml}
    <div class="status" id="statusEl"></div>

    ${tipHtml}

    <a class="backlink" href="/${setKey}/">Kembali ke semua huruf</a>
  </div>`;

  const playersJson = JSON.stringify(
    players.map((p) => ({ id: p.id, file: `/audio/${setInfo.audioDir}/${p.file}` }))
  );

  const script = `
  (function(){
    var players = ${playersJson};
    var audio = new Audio();
    var mode = players[0].id;
    var variantOverride = null;
    var soundstage = document.getElementById('soundstage');
    var playBtn = document.getElementById('playBtn');
    var playIcon = document.getElementById('playIcon');
    var pauseIcon = document.getElementById('pauseIcon');
    var statusEl = document.getElementById('statusEl');
    var variantRow = document.getElementById('variantRow');

    function currentFile(){
      if (mode === 'bunyi' && variantOverride) return variantOverride;
      var p = players.find(function(p){ return p.id === mode; });
      return p ? p.file : null;
    }
    function setPlayingUI(isPlaying){
      soundstage.classList.toggle('playing', isPlaying);
      playIcon.style.display = isPlaying ? 'none' : 'block';
      pauseIcon.style.display = isPlaying ? 'block' : 'none';
    }
    var loadedFile = null;

    function playFresh(){
      statusEl.textContent = '';
      var f = currentFile();
      if (!f){ statusEl.textContent = 'Rekaman untuk kartu ini belum tersedia.'; return; }
      loadedFile = f;
      audio.pause();
      audio.src = f;
      audio.currentTime = 0;
      audio.play().catch(function(){ statusEl.textContent = 'Rekaman untuk kartu ini belum tersedia.'; });
    }
    function setMode(id){
      mode = id;
      document.querySelectorAll('#modeRow .chip').forEach(function(c){
        c.classList.toggle('active', c.dataset.mode === id);
      });
      if (variantRow) variantRow.style.display = (id === 'bunyi') ? 'flex' : 'none';
      playFresh();
    }

    document.querySelectorAll('#modeRow .chip').forEach(function(c){
      c.addEventListener('click', function(){ setMode(c.dataset.mode); });
    });
    if (variantRow) {
      variantRow.querySelectorAll('.chip.variant').forEach(function(v){
        v.addEventListener('click', function(){
          variantOverride = v.dataset.variantFile;
          variantRow.querySelectorAll('.chip.variant').forEach(function(x){ x.classList.remove('active'); });
          v.classList.add('active');
          playFresh();
        });
      });
    }

    playBtn.addEventListener('click', function(){
      if (!audio.paused){ audio.pause(); return; }
      var f = currentFile();
      if (f && f === loadedFile && !audio.ended){
        audio.play().catch(function(){ statusEl.textContent = 'Rekaman untuk kartu ini belum tersedia.'; });
      } else {
        playFresh();
      }
    });
    audio.addEventListener('play', function(){ setPlayingUI(true); });
    audio.addEventListener('pause', function(){ setPlayingUI(false); });
    audio.addEventListener('ended', function(){ setPlayingUI(false); });
    audio.addEventListener('error', function(){ statusEl.textContent = 'Rekaman untuk kartu ini belum tersedia.'; setPlayingUI(false); });

    document.addEventListener('keydown', function(e){
      if (e.key === 'ArrowLeft') window.location.href = '/${setKey}/${prev}/';
      if (e.key === 'ArrowRight') window.location.href = '/${setKey}/${next}/';
    }, { once: true });

    // mark progress
    try {
      var key = ${JSON.stringify(progressKey(setKey))};
      var progress = JSON.parse(localStorage.getItem(key)) || {};
      progress[${JSON.stringify(letter)}] = true;
      localStorage.setItem(key, JSON.stringify(progress));
    } catch(e){}
  })();`;

  return pageShell({
    title: `${letter.toUpperCase()}${letter} · ${entry.word}`,
    description: `Dengarkan pengucapan huruf ${letter.toUpperCase()} — ${entry.word}, kartu flashcard ${setInfo.label} Tumbuh Tuntun.`,
    setInfo,
    bodyHtml: body,
    extraScript: script,
  });
}

// ---------- panduan page ----------
function renderPanduanPage(setKey) {
  const setInfo = SETS[setKey];

  const keunggulanHuruf = [
    ["🔊", "<b>Audio bunyi huruf, suku kata, &amp; kata di setiap kartu</b> — membantu si kecil mengenali bunyi huruf sampai melafalkan kata dengan benar."],
    ["🌱", "<b>Nilai adab Islami terintegrasi</b> — setiap kartu membawa pesan nilai, bukan sekadar kosakata."],
    ["🎯", "<b>Satu kartu, satu konsep</b> — tanpa distraksi visual lain (prinsip isolasi kesulitan ala Montessori)."],
    ["🖼️", "<b>Ilustrasi realistis, bukan kartun/fantasi</b> — sesuai prinsip Montessori yang menghindari citra fantasi untuk anak usia dini."],
    ["✍️", "<b>Huruf 'a'/'g' berbentuk tulisan tangan, huruf besar 'I' dibuat berbeda dari 'l' dan angka '1'</b> — sesuai kaidah keterbacaan anak."],
    ["🍎", "<b>Kata dipilih dari benda nyata &amp; konkret</b> — bukan konsep abstrak, sesuai prinsip Montessori <i>concrete before abstract</i>."],
    ["🧭", "<b>Progres tersimpan otomatis</b> — anak belajar dengan ritmenya sendiri, mendukung pembelajaran mandiri."],
    ["👁️", "<b>Kombinasi lihat, dengar &amp; gerak</b> — mengikuti prinsip materi bahasa Montessori (seperti <i>sandpaper letters</i>) yang menghubungkan bentuk, bunyi, dan gerakan sekaligus untuk memperkuat ingatan."],
  ];

  const keunggulanAlphabet = [
    ["🔊", "<b>Audio bunyi huruf &amp; kata di setiap kartu</b> — anak mendengar bunyi fonem terlebih dahulu, lalu kata utuh, sesuai urutan synthetic phonics."],
    ["🇬🇧", "<b>Konten Bahasa Inggris, nilai tetap Islami</b> — kosakata dan tips untuk Ayah Ibu dalam Bahasa Inggris, namun nilai dan rujukan budaya yang menyertainya tetap Islami."],
    ["👨‍👩‍👧", "<b>Ayah Ibu tidak perlu fasih Bahasa Inggris</b> — audio dan Panduan disusun supaya orang tua tetap bisa mendampingi anak belajar, apa pun tingkat kefasihan mereka."],
    ["🎯", "<b>Satu kartu, satu kata</b> — tanpa distraksi visual lain, membantu anak fokus pada satu konsep baru."],
    ["🖼️", "<b>Ilustrasi realistis, bukan kartun/fantasi</b> — kata dipilih dari benda nyata &amp; konkret yang bisa dikenali anak sehari-hari."],
    ["✍️", "<b>Huruf besar &amp; kecil ditampilkan berdampingan</b> — membantu anak mengenali bentuk huruf dalam dua ragam sejak awal."],
    ["🧭", "<b>Progres tersimpan otomatis</b> — anak belajar dengan ritmenya sendiri di situs ini."],
  ];

  const keunggulan = setKey === "h" ? keunggulanHuruf : keunggulanAlphabet;
  const keunggulanHtml = keunggulan
    .map(([icon, text]) => `<div class="keunggulanitem"><div class="ic">${icon}</div><div class="tx">${text}</div></div>`)
    .join("");

  const middleSectionHuruf = `
    <section>
      <h2 class="titlefont">Metode Utama: Pelajaran Tiga Periode</h2>
      <p>Ini teknik klasik ala Montessori (dikembangkan Édouard Séguin, diadopsi Maria Montessori) untuk mengenalkan huruf baru pakai kartu — kata dan gambar di kartu berfungsi sebagai jembatan konkret supaya huruf tidak terasa abstrak, tapi fokus utamanya tetap pada huruf itu sendiri.</p>
      <div class="steplist">
        <div class="stepitem"><div class="num">1</div><div class="stepbody"><b>Pengenalan Huruf &amp; Bunyi — "Ini huruf..."</b><p>Tunjuk ke huruf besar di kartu (bukan gambarnya dulu), sebutkan nama dan bunyinya dengan jelas ("Ini huruf A, bunyinya /a/, seperti di kata Ayam"). Ajak anak menelusuri bentuk hurufnya pakai jari. Ulangi 2–3 kali.</p></div></div>
        <div class="stepitem"><div class="num">2</div><div class="stepbody"><b>Pengenalan — "Mana huruf...?"</b><p>Setelah 2–3 huruf diperkenalkan, taruh kartunya di depan anak. Minta ia menunjuk huruf yang disebut — bukan gambar bendanya. Ini tahap paling penting — ulangi berkali-kali sampai anak benar-benar yakin. Kalau salah, jangan dikoreksi keras, cukup ulangi tahap 1 lagi.</p></div></div>
        <div class="stepitem"><div class="num">3</div><div class="stepbody"><b>Mengingat — "Ini huruf apa? Bunyinya apa?"</b><p>Tunjukkan hurufnya, anak menjawab nama dan bunyi hurufnya sendiri tanpa dibantu. Jangan buru-buru — tunggu sampai yakin anak akan berhasil di tahap 2 dulu, supaya ia tidak terus-terusan merasa "salah".</p></div></div>
      </div>
    </section>
    <section>
      <h2 class="titlefont">Cara Alternatif (Variasi Bermain)</h2>
      <p>Selain metode utama di atas, ada beberapa cara lain memakai kartu ini tergantung situasi dan waktu yang tersedia — semuanya tetap berfokus pada pengenalan huruf, bukan sekadar nama benda:</p>
      <div class="altlist">
        <div class="altitem"><b>Sesi Kilat Harian</b><span>Untuk huruf yang sudah pernah dikenalkan, review cepat 5 menit tiap hari — langsung tanya "Huruf apa ini? Bunyinya apa?" sebagai latihan ingatan.</span></div>
        <div class="altitem"><b>Berburu Benda</b><span>Ambil satu kartu, ajak anak mencari benda lain di rumah yang namanya diawali huruf yang sama.</span></div>
        <div class="altitem"><b>Sortir &amp; Kelompokkan</b><span>Sebar beberapa kartu yang sudah dikenal, siapkan 2 area "Huruf Vokal" dan "Huruf Konsonan". Ajak anak mengelompokkan tiap kartu ke area yang tepat.</span></div>
        <div class="altitem"><b>Tebak Suara</b><span>Putar audio dari QR code tanpa menunjukkan kartunya dulu — minta anak menebak huruf dan bunyinya sebelum kartu diperlihatkan sebagai jawaban.</span></div>
      </div>
    </section>
    <section>
      <h2 class="titlefont">Fitur Pendukung</h2>
      <p>Setiap kartu juga membawa satu aktivitas Montessori sederhana dan nilai adab yang bisa dibaca dan dipraktikkan bersama Ayah Ibu. Progres yang sudah dijelajahi tersimpan otomatis di situs ini, dan setelah seluruh ${TOTAL_LETTERS} huruf selesai, ambil sertifikat pencapaian sebagai kenang-kenangan perjalanan belajarnya.</p>
    </section>`;

  const middleSectionAlphabet = `
    <section>
      <h2 class="titlefont">Cara Menggunakan</h2>
      <p>Pindai QR code di tiap kartu fisik, atau buka langsung dari daftar huruf di situs ini. Setiap kartu punya dua mode audio:</p>
      <p><b>Bunyi Huruf</b> — bunyi fonem huruf itu sendiri, terpisah dari kata. Dengarkan bersama anak dan ajak ia menirukan bunyinya sebelum melihat katanya.</p>
      <p><b>Kata</b> — suku kata dan kata utuh, membantu anak menghubungkan bunyi huruf dengan kata nyata.</p>
    </section>
    <section>
      <h2 class="titlefont">Catatan untuk Ayah Ibu</h2>
      <p>Seluruh audio pengucapan pada Alphabet ini dibawakan langsung oleh anak dari tim Tumbuh Tuntun — bukan penutur asli, namun direkam dan diproses dengan cermat agar tetap jelas dan mudah ditirukan. Tujuannya bukan aksen yang sempurna, tapi keberanian anak untuk mulai mengucapkan kata baru.</p>
      <p>Progres yang sudah dijelajahi tersimpan otomatis di situs ini, dan setelah seluruh ${TOTAL_LETTERS} huruf selesai, ambil sertifikat pencapaian sebagai kenang-kenangan perjalanan belajarnya.</p>
    </section>`;

  const body = `
  <div class="panduanpage">
    <h1 class="titlefont">Panduan Lengkap</h1>
    <a class="backlink" href="/${setKey}/">Kembali ke semua huruf</a>
    <section>
      <h2 class="titlefont">Kenapa Flashcard ${setInfo.label} Ini?</h2>
      <div class="keunggulanlist">${keunggulanHtml}</div>
    </section>
    ${setKey === "h" ? middleSectionHuruf : middleSectionAlphabet}
    <a class="backlink" href="/${setKey}/">Kembali ke semua huruf</a>
    <div class="funnel noprint">
      Konten &amp; aktivitas Tumbuh Tuntun lainnya ada di <a href="https://instagram.com/tumbuhtuntun" target="_blank" rel="noopener">@tumbuhtuntun</a>
    </div>
  </div>`;

  return pageShell({
    title: `Panduan ${setInfo.label}`,
    description: `Panduan lengkap penggunaan flashcard ${setInfo.label} Tumbuh Tuntun untuk Ayah Ibu.`,
    setInfo,
    bodyHtml: body,
  });
}

// ---------- sertifikat page ----------
function renderSertifikatPage(setKey) {
  const setInfo = SETS[setKey];
  const alphabetSpans = LETTERS.map((l) => `<span>${l.toUpperCase()}</span>`).join("");
  const leafCorner = `<svg class="certcorner" viewBox="0 0 34 34" fill="none"><path d="M2 2C10 2 22 6 30 20C24 14 14 10 2 2Z" fill="var(--sage)"/></svg>`;
  const badge = `<svg class="certbadge" viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="26" r="20" fill="var(--terracotta)" opacity="0.15"/>
    <circle cx="32" cy="26" r="16" fill="none" stroke="var(--terracotta)" stroke-width="2"/>
    <path d="M24 26l5 5 11-11" stroke="var(--terracotta)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M24 40l-5 16 13-7 13 7-5-16" fill="var(--sage)" opacity="0.7"/>
  </svg>`;

  const body = `
  <div class="cert">
    <div class="certcard" id="certCard">
      ${leafCorner.replace('class="certcorner"', 'class="certcorner tl"')}
      ${leafCorner.replace('class="certcorner"', 'class="certcorner tr"')}
      ${leafCorner.replace('class="certcorner"', 'class="certcorner bl"')}
      ${leafCorner.replace('class="certcorner"', 'class="certcorner br"')}
      <span class="certconfetti" style="width:8px;height:8px;background:var(--sage);opacity:.5;top:22px;left:38%;"></span>
      <span class="certconfetti" style="width:6px;height:6px;background:var(--dustyblue);opacity:.5;top:44px;left:60%;"></span>
      <span class="certconfetti" style="width:7px;height:7px;background:var(--terracotta);opacity:.4;top:18px;right:34%;"></span>
      <span class="certconfetti" style="width:6px;height:6px;background:var(--sage);opacity:.4;bottom:70px;left:14%;"></span>
      <span class="certconfetti" style="width:8px;height:8px;background:var(--terracotta);opacity:.35;bottom:60px;right:12%;"></span>
      <img class="certlogo" src="data:image/png;base64,${LOGO_B64}" alt="Tumbuh Tuntun">
      ${badge}
      <div class="eyebrow">${setInfo.certEyebrow}</div>
      <h1 class="titlefont">${setInfo.certTitle}</h1>
      <p>Diberikan kepada</p>
      <input class="certname titlefont" id="certName" placeholder="Tulis nama si kecil di sini" value="Ananda">
      <p>${setInfo.certBody}</p>
      <div class="certdate" id="certDate"></div>
      <div class="certalphabet">${alphabetSpans}</div>
      <div class="certactions noprint">
        <button class="printbtn" onclick="window.print()">Cetak / Simpan sebagai PDF</button>
      </div>
    </div>
    <div style="text-align:center;margin-top:18px;" class="noprint">
      <a class="backlink" href="/${setKey}/">Kembali ke semua huruf</a>
    </div>
  </div>`;

  const script = `
  (function(){
    var key = ${JSON.stringify(progressKey(setKey))};
    var TOTAL = ${TOTAL_LETTERS};
    var progress = {};
    try { progress = JSON.parse(localStorage.getItem(key)) || {}; } catch(e){}
    var done = Object.keys(progress).length;
    if (done < TOTAL) {
      document.getElementById('certCard').innerHTML =
        '<div class="certlockmsg">Sertifikat ini terbuka setelah seluruh ' + TOTAL + ' huruf dijelajahi.<br>Progres kamu saat ini: ' + done + ' / ' + TOTAL + '.<br><a class="backlink" href="/${setKey}/">Lanjutkan menjelajah</a></div>';
      return;
    }
    var today = new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
    document.getElementById('certDate').textContent = today;
  })();`;

  return pageShell({
    title: `Sertifikat ${setInfo.label}`,
    description: `Sertifikat pencapaian ${setInfo.label} Tumbuh Tuntun.`,
    setInfo,
    bodyHtml: body,
    extraScript: script,
  });
}

// ---------- routing ----------
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const parts = url.pathname.split("/").filter(Boolean);

    if (parts.length === 1 && SETS[parts[0]]) {
      return new Response(renderGridPage(parts[0]), { headers: { "Content-Type": "text/html; charset=UTF-8" } });
    }

    if (parts.length === 2 && SETS[parts[0]]) {
      const setKey = parts[0];
      const sub = parts[1].toLowerCase();

      if (sub === "panduan") {
        return new Response(renderPanduanPage(setKey), { headers: { "Content-Type": "text/html; charset=UTF-8" } });
      }
      if (sub === "sertifikat") {
        return new Response(renderSertifikatPage(setKey), { headers: { "Content-Type": "text/html; charset=UTF-8" } });
      }
      if (SETS[setKey].data[sub]) {
        const cardHtml = renderCardPage(setKey, sub);
        if (cardHtml === null) {
          return Response.redirect(`${url.origin}/${setKey}/`, 302);
        }
        return new Response(cardHtml, { headers: { "Content-Type": "text/html; charset=UTF-8" } });
      }
      return new Response("Huruf tidak ditemukan", { status: 404 });
    }

    // Fallback: serve static assets (audio, dll)
    return env.ASSETS.fetch(request);
  },
};
