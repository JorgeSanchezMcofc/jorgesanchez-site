# -*- coding: utf-8 -*-
"""Colores, letras y acomodo de jorgesanchez.me/recetas.

Fondo blanco, portada rosa mexicano, letra ancha y tarjetas grandes. La letra
(Archivo, de licencia libre) vive en recetas/letras: la página no carga nada de fuera.
"""

CSS = """
@font-face { font-family: "Archivo Ancha"; src: url("@@RAIZ@@letras/archivo-titulos.woff2") format("woff2"); font-weight: 800; font-display: swap; }
@font-face { font-family: "Archivo"; src: url("@@RAIZ@@letras/archivo-texto.woff2") format("woff2"); font-weight: 400 700; font-display: swap; }
:root {
  --fondo: #FFFFFF; --caja: #F4F1EE; --tinta: #1A1214; --suave: #665A5C; --linea: #E2DCD8;
  --rosa: #FF7FAE; --maiz: #FFC531; --chile: #B3202A; --negro: #1A1214;
  --papel: #F3ECDD; --hoja: #FBF7EC; --tinta-hoja: #231D15; --margen: #A63D32; --renglon: #BFCBD8;
  --ancha: "Archivo Ancha", "Archivo Black", "Arial Black", system-ui, sans-serif;
  --texto: "Archivo", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --lado: max(1.25rem, calc((100vw - 70rem) / 2));
  color-scheme: light;
}
@media screen and (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --fondo: #171113; --caja: #271D20; --tinta: #F8EFF0; --suave: #BBACAF; --linea: #3B2E32; --chile: #FF8A84; color-scheme: dark;
  }
}
:root[data-theme="dark"] {
  --fondo: #171113; --caja: #271D20; --tinta: #F8EFF0; --suave: #BBACAF; --linea: #3B2E32; --chile: #FF8A84; color-scheme: dark;
}
*, *::before, *::after { box-sizing: border-box; min-width: 0; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--fondo); color: var(--tinta); font: 400 1.0625rem/1.55 var(--texto); overflow-x: clip; }
a { color: inherit; }
img, svg { max-width: 100%; }
.piezas { position: absolute; }
[hidden] { display: none !important; }
h1, h2 { font-family: var(--ancha); font-weight: 800; line-height: 1.04; letter-spacing: -.02em; margin: 0; text-wrap: balance; }
a:focus-visible, button:focus-visible, input:focus-visible { outline: 3px solid var(--tinta); outline-offset: 3px; }
.cara {
  flex: none; display: grid; place-items: center; width: 2.1rem; height: 2.1rem; border-radius: 50%;
  background: var(--maiz); color: var(--negro); font: 700 .8125rem/1 var(--texto);
}
.tipo {
  display: inline-block; padding: .4rem .75rem; border-radius: 99px; background: #fff; color: var(--negro);
  font: 600 .875rem/1 var(--texto);
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
"""

CSS_INDICE = """
.portada { background: var(--rosa); color: var(--negro); padding: clamp(2rem, 6vw, 4.5rem) var(--lado) 0; overflow: hidden; }
.portada h1 { font-size: clamp(2.5rem, 9.4vw, 5.5rem); max-width: 11ch; }
.portada p { margin: 1rem 0 1.4rem; max-width: 34rem; }
.portada input {
  display: block; width: 100%; max-width: 34rem; height: 3.25rem; padding: 0 1.4rem; font: inherit;
  color: var(--negro); background: #fff; border: 0; border-radius: 99px;
}
.portada input::placeholder { color: #665A5C; opacity: 1; }
.portada input:focus-visible { outline-color: var(--negro); }
.mesa { display: block; width: calc(100% + 2 * var(--lado)); max-width: none; margin: 1.25rem calc(-1 * var(--lado)) 0; height: clamp(12rem, 36vw, 24rem); }
@media (min-width: 52rem) {
  .portada { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto auto 1fr; column-gap: 2rem; padding-top: 0; }
  .portada > * { grid-column: 1; }
  .portada h1 { font-size: clamp(3rem, 5.6vw, 4.75rem); padding-top: 4.5rem; }
  .portada input { align-self: start; }
  .mesa { grid-column: 2; grid-row: 1 / 4; width: calc(100% + var(--lado)); height: 30rem; margin: 0; }
  .izquierda { display: none; }
}

.filtros { display: grid; gap: .6rem; padding: 1.25rem 0 0; }
.fila { display: flex; gap: .5rem; overflow-x: auto; padding: .25rem var(--lado); scrollbar-width: none; }
.fila::-webkit-scrollbar { display: none; }
.fila button {
  flex: none; display: flex; align-items: center; gap: .55rem; min-height: 2.75rem; padding: 0 1.1rem;
  font: 600 1rem/1 var(--texto); color: var(--tinta); background: var(--caja); border: 0; border-radius: 99px; cursor: pointer;
}
.fila button[aria-pressed="true"] { background: var(--tinta); color: var(--fondo); }
.fila button:has(.cara) { padding-left: .35rem; }
.cuenta { margin: 1.4rem var(--lado) .9rem; color: var(--suave); }

#lista { list-style: none; margin: 0; padding: 0 var(--lado) 4.5rem; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.75rem .9rem; }
@media (min-width: 46rem) { #lista { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.5rem 1.5rem; } }
#lista a { display: block; text-decoration: none; }
.foto { position: relative; display: block; aspect-ratio: 4 / 5; border-radius: 1.25rem; overflow: hidden; }
.foto .tipo { box-shadow: 0 1px 6px rgb(0 0 0 / .28); }
.foto > img, .foto > svg { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .35s ease; }
#lista a:hover .foto > img, #lista a:hover .foto > svg { transform: scale(1.05); }
.foto .tipo { position: absolute; left: .6rem; top: .6rem; }
.nombre { display: block; margin: .8rem 0 .3rem; font-size: 1.1875rem; font-weight: 700; line-height: 1.2; text-wrap: balance; }
.dato { display: block; color: var(--suave); font-size: .9375rem; line-height: 1.4; }
@media (min-width: 46rem) { .nombre { font-size: 1.4rem; } }
.vacio { grid-column: 1 / -1; margin: 1rem 0; }
"""

CSS_RECETA = """
.cabeza { background: var(--color, var(--rosa)); color: var(--negro); }
.miga { margin: 0; padding: 1rem var(--lado); }
.miga a {
  display: inline-flex; align-items: center; min-height: 2.75rem; padding: 0 1.1rem; border-radius: 99px;
  background: #fff; color: var(--negro); font-weight: 600; text-decoration: none;
}
.miga a:focus-visible { outline-color: var(--negro); }
.titular { padding: .75rem var(--lado) 2rem; }
.titular h1 { font-size: clamp(2.25rem, 8.6vw, 4.75rem); margin: .9rem 0 1.1rem; overflow-wrap: break-word; }
.autor { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 0 .75rem; align-items: center; margin: 0; }
.autor .cara { width: 2.9rem; height: 2.9rem; background: var(--negro); color: #fff; font-size: 1rem; }
.autor b { display: block; font-size: 1.125rem; line-height: 1.25; }
.autor small { display: block; font-size: .9375rem; line-height: 1.35; }
.platillo { margin: 0; }
.platillo img, .platillo svg { display: block; width: 100%; height: clamp(17rem, 78vw, 34rem); object-fit: cover; }
@media (min-width: 52rem) {
  .cabeza { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto 1fr; }
  .miga, .titular { padding-right: 2.5rem; }
  .titular { align-self: center; padding-bottom: 3.5rem; }
  .titular h1 { font-size: clamp(2.5rem, 4.6vw, 4.5rem); }
  .platillo { grid-column: 2; grid-row: 1 / 3; }
  .platillo img, .platillo svg { height: 100%; min-height: 34rem; max-height: 44rem; }
}

.datos { display: flex; flex-wrap: wrap; gap: 1rem 2.25rem; margin: 0; padding: 1.4rem var(--lado); border-bottom: 1px solid var(--linea); }
.datos dt { color: var(--suave); font-size: .9375rem; line-height: 1.3; }
.datos dd { margin: 0; font-size: 1.125rem; font-weight: 700; }
.banda { padding: clamp(2rem, 5vw, 3.75rem) var(--lado) 0; }
.banda h2 { font-size: clamp(1.75rem, 6vw, 2.75rem); margin-bottom: 1.25rem; }
.historia { font-size: 1.25rem; line-height: 1.5; max-width: 40rem; margin: 0; }
.historia + .historia { margin-top: 1rem; }

.porciones { display: inline-flex; align-items: center; gap: .5rem; padding: .4rem; border-radius: 99px; background: var(--maiz); color: var(--negro); font-size: 1.125rem; font-weight: 600; }
.porciones button { width: 2.75rem; height: 2.75rem; border: 0; border-radius: 50%; background: var(--negro); color: #fff; font: 600 1.5rem/1 var(--texto); cursor: pointer; }
.porciones label { padding-left: .5rem; }
.porciones .unidad { padding-right: .5rem; }
.porciones input {
  width: 3.5rem; height: 2.75rem; padding: 0; text-align: center; font: 700 1.375rem/1 var(--texto); color: var(--negro);
  background: none; border: 0; border-radius: .5rem; -moz-appearance: textfield; appearance: textfield;
}
.porciones input::-webkit-outer-spin-button, .porciones input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.aviso { margin: .8rem 0 1.75rem; color: var(--suave); max-width: 40rem; }
.aviso button { padding: 0; border: 0; background: none; color: var(--tinta); font: inherit; font-weight: 700; text-decoration: underline; cursor: pointer; }

.grupos { display: grid; gap: 1rem; }
@media (min-width: 46rem) { .grupos { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; } }
.grupos > div { background: var(--caja); border-radius: 1.25rem; padding: 1.25rem 1.25rem .6rem; }
h3 { margin: 0 0 .35rem; font-size: 1.25rem; font-weight: 700; line-height: 1.25; }
.de-grupo { margin: 0 0 .35rem; color: var(--suave); }
.grupos ul { list-style: none; margin: 0; padding: 0; }
.grupos li { padding: .65rem 0; border-top: 1px solid var(--linea); }
.grupos li b { font-variant-numeric: tabular-nums; }
.grupos small { color: var(--suave); font-size: .9375rem; }
.grupos small.n { display: block; line-height: 1.4; }

.pasos { list-style: none; counter-reset: paso; margin: 0; padding: 0; display: grid; gap: 1.5rem; max-width: 46rem; }
.pasos li { counter-increment: paso; position: relative; padding-left: 3.75rem; font-size: 1.125rem; }
.pasos li::before {
  content: counter(paso); position: absolute; left: 0; top: -.2rem; display: grid; place-items: center;
  width: 2.6rem; height: 2.6rem; border-radius: 50%; background: var(--maiz); color: var(--negro); font: 800 1.125rem/1 var(--ancha);
}
.pasos li > b:first-child { display: block; font-size: 1.25rem; line-height: 1.3; }
.secretos { margin: 0; padding: 0; list-style: none; display: grid; gap: .75rem; max-width: 46rem; }
.secretos li { padding: 1rem 1.25rem; border-radius: 1.25rem; background: var(--rosa); color: var(--negro); }
.pendiente > div { padding: 1.25rem; border: 2px dashed var(--chile); border-radius: 1.25rem; max-width: 46rem; }
.pendiente ul { margin: 0; padding-left: 1.2rem; }

/* El original se queda como cuaderno: papel tibio, renglones azules y margen rojo. */
.original { margin-top: clamp(2.5rem, 6vw, 4.5rem); padding-bottom: clamp(2.5rem, 6vw, 4.5rem); background: var(--papel); color: var(--tinta-hoja); }
.fotos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 1.25rem; margin: 0 0 2rem; }
.fotos figure { margin: 0; max-width: 34rem; }
.fotos img { display: block; width: 100%; height: auto; border-radius: 1rem; }
figcaption { margin-top: .5rem; font-size: .9375rem; }
.hoja {
  --alto: 2rem; max-width: 46rem; padding: 1rem 1rem 2rem 2.6rem; border-radius: 1rem; line-height: var(--alto);
  background-color: var(--hoja);
  background-image:
    linear-gradient(to right, transparent 1.6rem, var(--margen) 1.6rem, var(--margen) calc(1.6rem + 1px), transparent calc(1.6rem + 1px)),
    linear-gradient(to bottom, var(--renglon) 1px, transparent 1px);
  background-size: 100% 100%, 100% var(--alto); background-position: 0 0, 0 calc(1rem + 1.6rem);
}
.hoja p { margin: 0 0 var(--alto); }
.hoja > :last-child { margin-bottom: 0; }
.hoja .nota { font-style: italic; font-size: .9375rem; color: #6A5F4E; }
footer { padding: 2rem var(--lado) 4rem; color: var(--suave); font-size: .9375rem; }
footer p { margin: 0 0 .7rem; max-width: 46rem; }

@media print {
  :root, :root[data-theme] { --fondo: #fff; --caja: #fff; --tinta: #000; --suave: #444; --linea: #bbb; --papel: #fff; --hoja: #fff; --lado: 0; }
  body { font-size: 10.5pt; line-height: 1.45; }
  .cabeza { display: block; background: none; }
  .miga, .platillo, .porciones button, .aviso button { display: none; }
  .porciones { background: none; padding: 0; }
  .titular { padding: 0 0 8pt; }
  .titular h1 { font-size: 26pt; }
  .banda { padding-top: 14pt; }
  .banda h2 { font-size: 16pt; margin-bottom: 6pt; break-after: avoid; }
  .grupos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grupos > div { padding: 0; }
  .grupos li { padding: 3pt 0; }
  .pasos { gap: 6pt; }
  .pasos li { font-size: inherit; }
  .fotos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  li, figure { break-inside: avoid; }
  .original { break-before: page; margin: 0; }
  .hoja { background-image: none; padding: 0; line-height: 1.6; }
}
"""
