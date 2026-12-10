// Genera las placas para historias (1080x1920, 9:16), respetando zonas seguras arriba y abajo.
const { chromium } = require('playwright');
const path = require('path');

const W = 1080, H = 1920;
const fs = require('fs');
const IMG = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'img', f)).toString('base64');

const base = `
  * { margin:0; padding:0; box-sizing:border-box; }
  body { width:${W}px; height:${H}px; overflow:hidden; font-family:'Inter', sans-serif;
         -webkit-font-smoothing:antialiased; }
  .slide { position:relative; width:${W}px; height:${H}px; overflow:hidden; }
  .photo { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .brand { position:absolute; top:250px; left:72px; font-size:22px; letter-spacing:6px;
           font-weight:600; text-transform:uppercase; z-index:3; }
  .num { display:none; position:absolute; top:56px; right:72px; font-size:22px; letter-spacing:3px;
         font-weight:500; z-index:3; }
  .serif { font-family:'Caladea', 'DejaVu Serif', serif; }
  .shade-bottom { position:absolute; left:0; right:0; bottom:0; height:58%; z-index:1;
     background:linear-gradient(to top, rgba(17,15,12,.88) 0%, rgba(17,15,12,.62) 45%, rgba(17,15,12,0) 100%); }
  .shade-top { position:absolute; left:0; right:0; top:0; height:55%; z-index:1;
     background:linear-gradient(to bottom, rgba(17,15,12,.85) 0%, rgba(17,15,12,.55) 50%, rgba(17,15,12,0) 100%); }
  .topfade { position:absolute; left:0; right:0; top:0; height:420px; z-index:1;
     background:linear-gradient(to bottom, rgba(17,15,12,.55), rgba(17,15,12,0)); }
  .text { position:absolute; left:72px; right:72px; z-index:2; color:#fff; }
  .text.bottom { bottom:380px; }
  .text.top { top:330px; }
  h1 { font-family:'Caladea', serif; font-weight:700; font-size:100px; line-height:1.02;
       letter-spacing:-1px; }
  h2 { font-family:'Caladea', serif; font-weight:700; font-size:74px; line-height:1.05; }
  p  { font-size:38px; line-height:1.38; font-weight:400; margin-top:26px; }
  b  { font-weight:700; }
  .tag { display:inline-block; font-size:22px; letter-spacing:4px; text-transform:uppercase;
         font-weight:600; padding:12px 22px; border:2px solid currentColor; border-radius:999px;
         margin-bottom:30px; }
  .swipe { position:absolute; right:72px; bottom:300px; z-index:3; color:#fff; font-size:26px;
           font-weight:500; letter-spacing:1px; }
  .accent { color:#E3C48F; }
`;

const photoSlide = ({ img, pos = '50% 50%', side = 'bottom', n, html, extra = '' }) => `
  <div class="slide">
    <img class="photo" src="${IMG(img)}" style="object-position:${pos}">
    <div class="shade-${side}"></div>${side === 'bottom' ? '<div class="topfade"></div>' : ''}
    <div class="brand" style="color:#fff">Mi Biombo Es Tu Biombo</div>
    <div class="num" style="color:#fff">${n}/7</div>
    <div class="text ${side}">${html}</div>
    ${extra}
  </div>`;

const slides = [
  // 1 · Portada
  photoSlide({
    img: 'fibra-mujer.png', pos: '50% 50%', side: 'bottom', n: 1,
    html: `<h1>Un ambiente.<br>Dos usos.<br><span class="accent">Cero obra.</span></h1>`,
    extra: `<div class="swipe">Tocá para seguir →</div>`,
  }),

  // 2 · Dato departamentos
  `<div class="slide" style="background:#F3EDE3; color:#1A1714">
     <div class="brand">Mi Biombo Es Tu Biombo</div>
     <div class="num">2/7</div>
     <div style="position:absolute; left:72px; right:72px; top:480px;">
       <div class="tag" style="color:#8A6A3D">El dato</div>
       <div class="serif" style="font-size:260px; font-weight:700; line-height:.9; letter-spacing:-5px; white-space:nowrap;">1<span style="font-size:110px; letter-spacing:-1px; color:#8A6A3D"> de cada </span>10</div>
       <div style="height:6px; width:120px; background:#1A1714; margin:56px 0 44px;"></div>
       <h2 style="font-size:68px">departamentos en venta en CABA supera los 100 m².</h2>
       <p style="font-size:36px; margin-top:34px; color:#4A433B">Los espacios se achican.<br><b style="color:#1A1714">Las ganas de tener un rincón propio, no.</b></p>
     </div>
     <div style="position:absolute; left:72px; bottom:330px; font-size:22px; color:#8C8378;">Fuente: iProfesional, oferta de departamentos en CABA.</div>
   </div>`,

  // 3 · Home office
  photoSlide({
    img: 'fibra-escritorio.png', pos: '50% 50%', side: 'bottom', n: 3,
    html: `<div class="tag">Home office</div>
           <h2>Tu oficina termina donde vos decidís.</h2>
           <p>Después de una interrupción tardamos <b class="accent">más de 20 minutos</b> en volver a concentrarnos.</p>`,
  }),

  // 4 · Separar sin cerrar
  photoSlide({
    img: 'blanco-loft.png', pos: '50% 50%', side: 'bottom', n: 4,
    html: `<h2>Separar sin cerrar.</h2>
           <p>Deja pasar la luz y te da la privacidad que necesitás.</p>`,
  }),

  // 5 · Locales y consultorios
  photoSlide({
    img: 'blanco-escritorio.png', pos: '50% 50%', side: 'top', n: 5,
    html: `<div class="tag">Locales · Consultorios · Estudios</div>
           <h2>Un probador, una sala de espera o un área privada.</h2>
           <p>Lo armás y lo desarmás en segundos, <b>sin tocar una pared.</b></p>`,
  }),

  // 6 · Mascotas
  photoSlide({
    img: 'mini-perro.png', pos: '50% 50%', side: 'top', n: 6,
    html: `<div class="tag">Mini biombo · 90 cm</div>
           <h2><span class="accent">8 de cada 10</span> hogares argentinos tienen mascota</h2>
           <p>Armale su espacio seguro, <b>sin rejas</b> y combinado con tu deco.</p>`,
  }),

  // 7 · Cierre
  `<div class="slide" style="background:#151311; color:#F3EDE3">
     <div class="brand" style="color:#E3C48F">Mi Biombo Es Tu Biombo</div>
     <div class="num">7/7</div>
     <div style="position:absolute; left:72px; right:72px; top:400px;">
       <h1 style="font-size:110px">Elegí el tuyo.</h1>
       <div style="display:flex; gap:28px; margin-top:70px;">
         <div style="flex:1; border:2px solid #E3C48F; border-radius:28px; padding:44px 40px;">
           <div class="serif" style="font-size:120px; font-weight:700; line-height:1; color:#E3C48F">1,80<span style="font-size:52px"> m</span></div>
           <div style="font-size:34px; font-weight:600; margin-top:22px">Biombos altos</div>
           <div style="font-size:27px; line-height:1.4; color:#BDB4A8; margin-top:12px">Home office, locales, consultorios y ambientes.</div>
         </div>
         <div style="flex:1; border:2px solid #E3C48F; border-radius:28px; padding:44px 40px;">
           <div class="serif" style="font-size:120px; font-weight:700; line-height:1; color:#E3C48F">90<span style="font-size:52px"> cm</span></div>
           <div style="font-size:34px; font-weight:600; margin-top:22px">Mini biombos</div>
           <div style="font-size:27px; line-height:1.4; color:#BDB4A8; margin-top:12px">El rincón seguro de tu mascota.</div>
         </div>
       </div>
       <div style="margin-top:80px; font-size:44px; font-weight:600; line-height:1.3">Comprá online<br>o escribinos por DM 💬<br><span style="font-weight:400; color:#BDB4A8; font-size:34px">Te ayudamos a elegir el ideal para tu espacio.</span></div>
     </div>
     <div style="position:absolute; left:72px; bottom:360px; font-size:32px; letter-spacing:1px; color:#E3C48F; font-weight:500">@mibiomboestubiombo</div>
   </div>`,
];

(async () => {
  fs.mkdirSync(path.join(__dirname, '..', 'historias'), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  for (let i = 0; i < slides.length; i++) {
    await page.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${slides[i]}</body></html>`);
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(__dirname, '..', 'historias', `historia-${i + 1}.png`);
    await page.screenshot({ path: out });
    console.log('ok', out);
  }
  await browser.close();
})();
