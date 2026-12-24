#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Construye jorgesanchez.me/recetas a partir del receta.txt de cada receta.

Uso:  python3 recetas/_construir.py

Cada carpeta de recetas/ que tenga un receta.txt es una receta. Este programa
lee ese texto y escribe:
  - el index.html de cada receta (con el ajustador de porciones), y
  - el índice general, recetas/index.html (con buscador).

Las páginas se cambian editando receta.txt y volviendo a correr este programa,
no editando los index.html a mano. No necesita instalar nada.
"""
import html
import re
import sys
import unicodedata
from pathlib import Path

from _dibujos import MESA, SIMBOLOS, escena
from _estilo import CSS, CSS_INDICE, CSS_RECETA

AQUI = Path(__file__).resolve().parent
SITIO = 'https://jorgesanchez.me/recetas'

# ───────────────────────── Cantidades ─────────────────────────

FRACCIONES = {'½': 1 / 2, '¼': 1 / 4, '¾': 3 / 4, '⅓': 1 / 3, '⅔': 2 / 3}
GLIFOS = {'1/2': '½', '1/4': '¼', '3/4': '¾', '1/3': '⅓', '2/3': '⅔'}

# Peso: se guarda en gramos.
MASA = {'kg': 1000, 'g': 1}

# Volumen: tazas y cucharadas. Una cucharadita es un tercio de cucharada sopera.
VOLUMEN = {
    'taza': ('taza', 1), 'tazas': ('taza', 1),
    'cucharada sopera': ('cda', 1), 'cucharadas soperas': ('cda', 1),
    'cucharada': ('cda', 1), 'cucharadas': ('cda', 1),
    'cucharadita': ('cda', 1 / 3), 'cucharaditas': ('cda', 1 / 3),
}

# Cosas que se cuentan: singular -> (plural, a cuánto se redondea al ajustar porciones).
# Si una receta nueva usa una palabra que no está aquí, el programa avisa y se agrega.
CUENTAS = {
    'lata': ('latas', .25), 'bolsa': ('bolsas', .25), 'frasco': ('frascos', .25),
    'paquete': ('paquetes', .25), 'barra': ('barras', .25),
    'cabeza': ('cabezas', .25), 'cebolla': ('cebollas', .25),
    'rajita': ('rajitas', .25), 'raja': ('rajas', .25),
    'limón': ('limones', .5), 'naranja': ('naranjas', .5), 'naranja agria': ('naranjas agrias', .5),
    'diente': ('dientes', 1), 'clavo': ('clavos', 1), 'pimienta': ('pimientas', 1),
    'tomate': ('tomates', 1), 'huevo': ('huevos', 1), 'chile': ('chiles', .5),
    'chile poblano': ('chiles poblanos', .5), 'chile jalapeño': ('chiles jalapeños', .5),
    'chile ancho': ('chiles anchos', .5), 'chile cascabel': ('chiles cascabel', .5),
    'hoja': ('hojas', 1), 'rama': ('ramas', 1), 'ramita': ('ramitas', 1),
    'pieza': ('piezas', 1), 'papa': ('papas', 1), 'zanahoria': ('zanahorias', 1),
    'pizca': ('pizcas', 1), 'elote': ('elotes', .5), 'calabacita': ('calabacitas', .5),
    'cuchara': ('cucharas', .5), 'tapita': ('tapitas', .5),
    'cebolla morada': ('cebollas moradas', .25), 'pepino': ('pepinos', .5),
    'varita': ('varitas', .5), 'aguacate': ('aguacates', .5), 'manojo': ('manojos', .25),
}
PLURALES = {plural: singular for singular, (plural, _) in CUENTAS.items()}

RE_CANTIDAD = re.compile(r'^(?:(\d+(?:\.\d+)?)(?![\d/.]))?\s*(½|¼|¾|⅓|⅔|\d+/\d+)?\s*')


class ErrorDeReceta(Exception):
    pass


def esc(texto):
    return html.escape(texto, quote=True)


def en_linea(texto):
    """Texto de una línea: **negritas** y [notas entre corchetes]."""
    t = esc(texto)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'\[(.+?)\]', r'<span class="nota">\1</span>', t)
    return t


def numero(valor):
    """2000.0 -> '2000', 0.5 -> '0.5'."""
    return ('%.4f' % valor).rstrip('0').rstrip('.')


def libras(gramos):
    lb = gramos / 453.592
    if lb >= 1:
        return '(%s lb)' % numero(round(lb, 1))
    return '(%d oz)' % max(1, round(gramos / 28.3495))


def leer_ingrediente(linea, donde):
    """'2 kg de puerco' -> HTML con la cantidad marcada para poder ajustarla."""
    m = RE_CANTIDAD.match(linea)
    entero, fraccion = m.group(1), m.group(2)
    if not entero and not fraccion:
        return esc(linea)  # sin cantidad: 'Agua, no mucha'
    valor = float(entero or 0)
    if fraccion:
        if fraccion in FRACCIONES:
            valor += FRACCIONES[fraccion]
        else:
            a, b = fraccion.split('/')
            valor += int(a) / int(b)
    escrito = (entero or '') + (GLIFOS.get(fraccion, fraccion) if fraccion else '')
    resto = linea[m.end():]
    bajo = resto.lower()

    def sigue(unidad):
        return re.match(re.escape(unidad) + r'(?![\wáéíóúñ])', bajo) is not None

    for unidad in sorted(VOLUMEN, key=len, reverse=True):
        if sigue(unidad):
            tipo, factor = VOLUMEN[unidad]
            cola = resto[len(unidad):]
            return '<b data-t="%s" data-n="%s">%s %s</b>%s' % (
                tipo, numero(valor * factor), escrito, esc(resto[:len(unidad)]), esc(cola))
    for unidad, gramos in MASA.items():
        if sigue(unidad):
            total = valor * gramos
            cola = resto[len(unidad):]
            return '<b data-t="g" data-n="%s">%s %s</b>%s <small data-t="us" data-n="%s">%s</small>' % (
                numero(total), escrito, unidad, esc(cola), numero(total), libras(total))
    nombres = dict(PLURALES)
    nombres.update({singular: singular for singular in CUENTAS})
    for p in sorted(nombres, key=len, reverse=True):  # primero los nombres largos: 'chile poblano' antes que 'chile'
        if sigue(p):
            singular = nombres[p]
            plural, paso = CUENTAS[singular]
            cola = resto[len(p):]
            return '<b data-t="cuenta" data-n="%s" data-uno="%s" data-varios="%s" data-paso="%s">%s %s</b>%s' % (
                numero(valor), esc(singular), esc(plural), numero(paso), escrito, esc(resto[:len(p)]), esc(cola))
    raise ErrorDeReceta(
        '%s: no sé cómo ajustar "%s". Agrega la unidad a CUENTAS en _construir.py '
        'o escribe la línea sin número al principio.' % (donde, linea))


# ───────────────────────── Lectura de receta.txt ─────────────────────────

def leer_receta(carpeta):
    archivo = carpeta / 'receta.txt'
    lineas = archivo.read_text(encoding='utf-8').splitlines()
    r = {'carpeta': carpeta.name, 'datos': {}, 'fotos': [], 'platillo': None, 'grupos': [], 'pasos': [],
         'faltan': [], 'secretos': [], 'titulo_secretos': 'Secretos', 'historia': [], 'cuaderno': [],
         'titulo_original': 'El original', 'notas': [], 'buscar': []}
    seccion = None
    grupo = None
    bloque = []

    def cerrar_bloque():
        if bloque:
            r['cuaderno'].append(list(bloque))
            bloque.clear()

    for n, cruda in enumerate(lineas, 1):
        donde = '%s, línea %d' % (archivo.relative_to(AQUI), n)
        linea = cruda.rstrip()
        if linea.startswith('# '):
            r['titulo'] = linea[2:].strip()
            continue
        if linea.startswith('## '):
            cerrar_bloque()
            nombre = linea[3:].strip()
            seccion = nombre.lower()
            if seccion.startswith(('el cuaderno', 'la nota', 'las notas', 'la hoja', 'la tarjeta', 'el original')):
                r['titulo_original'] = nombre
                seccion = 'original'
            if seccion in ('secretos', 'consejos'):
                r['titulo_secretos'] = nombre
                seccion = 'secretos'
            grupo = None
            continue
        if seccion is None:
            if ':' in linea:
                clave, valor = [p.strip() for p in linea.split(':', 1)]
                if clave.lower() in ('foto', 'platillo'):
                    partes = [p.strip() for p in valor.split('|')]
                    partes += [''] * (3 - len(partes))
                    foto = {'archivo': partes[0], 'pie': partes[1], 'alt': partes[2] or partes[1]}
                    if clave.lower() == 'foto':
                        r['fotos'].append(foto)
                    else:
                        r['platillo'] = foto
                else:
                    r['datos'][clave] = valor
            continue
        if seccion == 'ingredientes':
            if linea.startswith('### '):
                grupo = {'titulo': linea[4:].strip(), 'nota': '', 'items': []}
                r['grupos'].append(grupo)
            elif linea.startswith('- '):
                if grupo is None:
                    grupo = {'titulo': '', 'nota': '', 'items': []}
                    r['grupos'].append(grupo)
                texto = linea[2:].strip()
                grupo['items'].append({'html': leer_ingrediente(texto, donde), 'nota': ''})
                r['buscar'].append(RE_CANTIDAD.sub('', texto))
            elif linea.startswith('  ') and linea.strip() and grupo and grupo['items']:
                grupo['items'][-1]['nota'] = linea.strip()
            elif linea.strip() and grupo is not None:
                grupo['nota'] = (grupo['nota'] + ' ' + linea.strip()).strip()
        elif seccion == 'preparación':
            m = re.match(r'^\d+\.\s+(.*)$', linea)
            if m:
                r['pasos'].append(m.group(1))
        elif seccion == 'historia':
            if linea.strip():
                r['historia'].append(linea.strip())
        elif seccion == 'secretos':
            if linea.startswith('- '):
                r['secretos'].append(linea[2:].strip())
        elif seccion == 'falta por anotar':
            if linea.startswith('- '):
                r['faltan'].append(linea[2:].strip())
        elif seccion == 'original':
            if linea.strip():
                bloque.append(linea.strip())
            else:
                cerrar_bloque()
        elif seccion == 'notas':
            if linea.startswith('- '):
                r['notas'].append(linea[2:].strip())
    cerrar_bloque()

    if 'titulo' not in r:
        raise ErrorDeReceta('%s: falta el título (una línea que empiece con "# ").' % archivo)
    rinde = r['datos'].get('Rinde', '')
    m = re.match(r'(\d+)(?:\s*(?:a|o|-)\s*\d+)?\s*(.*)$', rinde)  # '25 personas' o '10 a 12 personas'
    r['base'] = int(m.group(1)) if m else None
    r['varios'] = (m.group(2).strip() if m else '') or 'porciones'
    r['uno'] = re.sub(r'(es|s)$', '', r['varios']) if r['varios'] != 'porciones' else 'porción'
    if r['varios'] == 'personas':
        r['uno'] = 'persona'
    r['autor'] = r['datos'].get('Autora') or r['datos'].get('Autor') or ''
    r['persona'] = r['autor'] or 'Por anotar'
    r['tipo'] = r['datos'].get('Tipo') or 'Otras'
    chica = Path(r['platillo']['archivo']).stem + '-chica.jpg' if r['platillo'] else ''
    r['miniatura'] = chica if chica and (carpeta / chica).exists() else ''
    return r


# ───────────────────────── Programas de las páginas ─────────────────────────

JS_PORCIONES = """
Array.prototype.forEach.call(document.querySelectorAll('.receta'), function (receta) {
  // Ajusta las cantidades al número de personas. Cada cantidad trae su valor original en data-n.
  var caja = receta.querySelector('.porciones');
  if (!caja) return;
  var BASE = parseInt(caja.getAttribute('data-base'), 10);
  var UNO = caja.getAttribute('data-uno'), VARIOS = caja.getAttribute('data-varios');
  var RINDE = caja.getAttribute('data-rinde');
  var campo = caja.querySelector('input');
  var unidad = caja.querySelector('.unidad');
  var aviso = receta.querySelector('.aviso');
  var piezas = Array.prototype.slice.call(receta.querySelectorAll('[data-n]'));
  piezas.forEach(function (el) { el.setAttribute('data-original', el.textContent); });

  var GLIFO = { 25: '\\u00BC', 50: '\\u00BD', 75: '\\u00BE' };

  // Redondea a pasos de un cuarto, medio o uno, y lo escribe con fracciones: 1.5 queda como 1 y medio.
  function mixto(valor, paso) {
    var r = Math.max(paso, Math.round(valor / paso) * paso);
    var entero = Math.floor(r + 1e-9);
    var resto = Math.round((r - entero) * 100);
    return { valor: r, texto: (entero || !resto ? String(entero) : '') + (GLIFO[resto] || '') };
  }
  function masa(g) {
    if (g >= 970) {
      var kg = g / 1000, cuarto = Math.round(kg * 4) / 4;
      if (Math.abs(kg - cuarto) < 0.03) return mixto(cuarto, 0.25).texto + ' kg';
      return (Math.round(kg * 10) / 10) + ' kg';
    }
    var exactos = { 250: '\\u00BC kg', 500: '\\u00BD kg', 750: '\\u00BE kg' };
    for (var k in exactos) { if (Math.abs(g - k) / k < 0.02) return exactos[k]; }
    var paso = g >= 100 ? 10 : 5;
    return Math.max(paso, Math.round(g / paso) * paso) + ' g';
  }
  function libras(g) {
    var lb = g / 453.592;
    if (lb >= 1) return '(' + (Math.round(lb * 10) / 10) + ' lb)';
    var oz = g / 28.3495;
    return '(' + (oz < 3 ? mixto(oz, 0.5).texto : Math.round(oz)) + ' oz)';
  }
  function tazas(t) {
    if (t < 0.24) return cucharadas(t * 16);
    var m = mixto(t, 0.25);
    return m.texto + (m.valor > 1 ? ' tazas' : ' taza');
  }
  function cucharadas(c) {
    if (c >= 16) return tazas(c / 16);
    if (c >= 0.875) {
      var m = mixto(c, 0.5);
      return m.texto + (m.valor > 1 ? ' cucharadas soperas' : ' cucharada sopera');
    }
    var t = mixto(c * 3, 0.25);
    return t.texto + (t.valor > 1 ? ' cucharaditas' : ' cucharadita');
  }
  function escribir(el, factor) {
    var n = parseFloat(el.getAttribute('data-n')) * factor;
    switch (el.getAttribute('data-t')) {
      case 'g': return masa(n);
      case 'us': return libras(n);
      case 'taza': return tazas(n);
      case 'cda': return cucharadas(n);
      default:
        var m = mixto(n, parseFloat(el.getAttribute('data-paso')) || 1);
        return m.texto + ' ' + (m.valor > 1 ? el.getAttribute('data-varios') : el.getAttribute('data-uno'));
    }
  }
  function poner(n) {
    piezas.forEach(function (el) {
      el.textContent = n === BASE ? el.getAttribute('data-original') : escribir(el, n / BASE);
    });
    unidad.textContent = n === 1 ? UNO : VARIOS;
    if (n === BASE) {
      aviso.textContent = 'La receta original es para ' + RINDE + '. Cambia el n\\u00FAmero y las cantidades se ajustan solas.';
    } else {
      aviso.textContent = 'Cantidades calculadas para ' + n + ' ' + (n === 1 ? UNO : VARIOS) +
        ' y redondeadas a medidas f\\u00E1ciles de usar. La receta original es para ' + RINDE + '. ';
      var volver = document.createElement('button');
      volver.type = 'button';
      volver.textContent = 'Volver a ' + BASE;
      volver.addEventListener('click', function () { campo.value = BASE; poner(BASE); });
      aviso.appendChild(volver);
    }
  }
  function leer() {
    var n = Math.round(parseFloat(campo.value));
    return n >= 1 ? Math.min(n, 500) : null;
  }
  campo.addEventListener('input', function () { var n = leer(); if (n) poner(n); });
  campo.addEventListener('change', function () { var n = leer() || BASE; campo.value = n; poner(n); });
  caja.querySelector('.menos').addEventListener('click', function () {
    var n = Math.max(1, (leer() || BASE) - 1); campo.value = n; poner(n);
  });
  caja.querySelector('.mas').addEventListener('click', function () {
    var n = Math.min(500, (leer() || BASE) + 1); campo.value = n; poner(n);
  });
  campo.value = BASE;
  caja.hidden = false;
  aviso.hidden = false;
  poner(BASE);
});
"""

JS_INDICE = """
(function () {
  // Buscador y filtros del índice. Sin este programa se ven todas las recetas.
  var lista = document.getElementById('lista');
  var campo = document.getElementById('buscar');
  var cuenta = document.getElementById('cuenta');
  var vacio = document.getElementById('vacio');
  var filtros = document.getElementById('filtros');
  function limpio(s) { return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, ''); }
  var recetas = Array.prototype.slice.call(lista.querySelectorAll('li[data-buscar]'));
  var elegido = { tipo: '', persona: '' };
  function pintar() {
    var palabras = limpio(campo.value).split(/\\s+/).filter(Boolean);
    var vistas = 0;
    recetas.forEach(function (li) {
      var texto = limpio(li.getAttribute('data-buscar'));
      var si = palabras.every(function (p) { return texto.indexOf(p) >= 0; }) &&
        (!elegido.tipo || li.getAttribute('data-tipo') === elegido.tipo) &&
        (!elegido.persona || li.getAttribute('data-persona') === elegido.persona);
      li.hidden = !si;
      if (si) vistas++;
    });
    var total = recetas.length;
    cuenta.textContent = (vistas === total ? '' : vistas + ' de ') + total + (total === 1 ? ' receta' : ' recetas');
    vacio.hidden = vistas > 0;
  }
  campo.addEventListener('input', pintar);
  Array.prototype.forEach.call(filtros.querySelectorAll('button'), function (b) {
    b.addEventListener('click', function () {
      var por = b.getAttribute('data-por'), valor = b.getAttribute('data-valor');
      elegido[por] = elegido[por] === valor ? '' : valor;
      Array.prototype.forEach.call(filtros.querySelectorAll('[data-por="' + por + '"]'), function (o) {
        o.setAttribute('aria-pressed', o.getAttribute('data-valor') === elegido[por] ? 'true' : 'false');
      });
      pintar();
    });
  });
  campo.hidden = false;
  filtros.hidden = false;
  pintar();
})();
"""

# ───────────────────────── Páginas ─────────────────────────

CABEZA = """<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>@@TITULO@@</title>
<meta name="description" content="@@DESCRIPCION@@">
@@COMPARTIR@@<!-- Página generada desde @@FUENTE@@ con recetas/_construir.py. Los cambios se hacen ahí, no aquí. -->
<style>@@CSS@@</style>
</head>
<body>
@@PIEZAS@@<main>
"""

PIE = """
</main>
@@JS@@</body>
</html>
"""


def compartir(titulo, descripcion, ruta, imagen=''):
    """Lo que se ve cuando alguien manda el link por WhatsApp o lo pega en redes."""
    m = ['<meta property="og:type" content="article">',
         '<meta property="og:title" content="%s">' % esc(titulo),
         '<meta property="og:description" content="%s">' % esc(descripcion),
         '<meta property="og:url" content="%s/%s">' % (SITIO, ruta)]
    if imagen:
        m.append('<meta property="og:image" content="%s/%s">' % (SITIO, imagen))
    m.append('<meta name="twitter:card" content="summary">')
    return '\n'.join(m) + '\n'


def pagina(titulo, descripcion, fuente, css, cuerpo, js='', extra='', raiz=''):
    cabeza = (CABEZA.replace('@@TITULO@@', esc(titulo)).replace('@@DESCRIPCION@@', esc(descripcion))
              .replace('@@COMPARTIR@@', extra).replace('@@FUENTE@@', fuente).replace('@@CSS@@', css.replace('@@RAIZ@@', raiz))
              .replace('@@PIEZAS@@', SIMBOLOS + '\n' if 'href="#p-' in cuerpo else ''))
    pie = PIE.replace('@@JS@@', '<script>%s</script>\n' % js if js else '')
    return cabeza + cuerpo + pie


def iniciales(nombre):
    """'Doña Gloria Alanís Rodríguez' -> 'GA'."""
    return ''.join(p[0] for p in nombre.split() if p.lower() not in ('doña', 'don'))[:2].upper()


def imagen_de(r, archivo, ruta=''):
    """La foto del platillo o, si todavía no hay, su dibujo. Devuelve (color de fondo, html)."""
    if archivo:
        ancho, alto = medidas(AQUI / r['carpeta'] / archivo)
        tam = ' width="%d" height="%d"' % (ancho, alto) if ancho else ''
        return '', '<img src="%s%s"%s alt="%s">' % (ruta, esc(archivo), tam, esc(r['platillo']['alt']))
    return escena(r['datos'].get('Dibujo', ''), r['tipo'])


def cuerpo_receta(r, ruta='', inicio='../'):
    """La receta completa. ruta va antes de cada foto; inicio es el regreso al índice."""
    d = r['datos']
    p = []
    fondo, imagen = imagen_de(r, r['platillo']['archivo'] if r['platillo'] else '', ruta)
    if r['platillo']:
        imagen = '<a href="%s%s">%s</a>' % (ruta, esc(r['platillo']['archivo']), imagen)
    p.append('<article class="receta">\n  <header class="cabeza"%s>\n' % (' style="--color:%s"' % fondo if fondo else ''))
    p.append('    <p class="miga"><a href="%s">Todas las recetas</a></p>\n' % inicio)
    p.append('    <div class="titular">\n      <span class="tipo">%s</span>\n      <h1>%s</h1>\n' % (esc(r['tipo']), esc(r['titulo'])))
    if r['autor']:
        extra = '<small>%s</small>' % esc(d['Parentesco']) if d.get('Parentesco') else ''
        p.append('      <p class="autor"><span class="cara" aria-hidden="true">%s</span><span><b>%s</b>%s</span></p>\n'
                 % (esc(iniciales(r['autor'])), esc(r['autor']), extra))
    p.append('    </div>\n    <figure class="platillo">%s</figure>\n  </header>\n' % imagen)

    filas = [(clave, esc(d[clave])) for clave in ('Año', 'Rinde', 'Contada por', 'Letra del cuaderno') if clave in d]
    if r['platillo'] and r['platillo']['pie']:
        filas.append(('Foto', esc(r['platillo']['pie'])))
    if filas:
        p.append('  <dl class="datos">\n')
        for clave, valor in filas:
            p.append('    <div><dt>%s</dt><dd>%s</dd></div>\n' % (esc(clave), valor))
        p.append('  </dl>\n')

    if r['historia']:
        p.append('  <section class="banda">\n')
        for parrafo in r['historia']:
            p.append('    <p class="historia">%s</p>\n' % en_linea(parrafo))
        p.append('  </section>\n')

    if r['grupos']:
        p.append('\n  <section class="banda">\n    <h2>Ingredientes</h2>\n')
        if r['base']:
            p.append(
                '    <div class="porciones" data-base="%d" data-rinde="%s" data-uno="%s" data-varios="%s" hidden>\n'
                '      <button type="button" class="menos" aria-label="Una menos">\u2212</button>\n'
                '      <label for="cuantos-%s">Para</label>\n'
                '      <input id="cuantos-%s" type="number" inputmode="numeric" min="1" max="500" step="1" value="%d">\n'
                '      <span class="unidad">%s</span>\n'
                '      <button type="button" class="mas" aria-label="Una más">+</button>\n'
                '    </div>\n'
                '    <p class="aviso" aria-live="polite" hidden></p>\n'
                % (r['base'], esc(d['Rinde']), esc(r['uno']), esc(r['varios']), r['carpeta'], r['carpeta'], r['base'], esc(r['varios'])))
        p.append('    <div class="grupos">\n')
        for g in r['grupos']:
            p.append('      <div>\n')
            if g['titulo']:
                p.append('        <h3>%s</h3>\n' % esc(g['titulo']))
            if g['nota']:
                p.append('        <p class="de-grupo">%s</p>\n' % en_linea(g['nota']))
            p.append('        <ul>\n')
            for it in g['items']:
                nota = '<small class="n">%s</small>' % en_linea(it['nota']) if it['nota'] else ''
                p.append('          <li>%s%s</li>\n' % (it['html'], nota))
            p.append('        </ul>\n      </div>\n')
        p.append('    </div>\n  </section>\n')

    if r['pasos']:
        p.append('\n  <section class="banda">\n    <h2>Preparación</h2>\n    <ol class="pasos">\n')
        for paso in r['pasos']:
            p.append('      <li>%s</li>\n' % en_linea(paso))
        p.append('    </ol>\n  </section>\n')

    if r['secretos']:
        p.append('\n  <section class="banda">\n    <h2>%s</h2>\n    <ul class="secretos">\n' % esc(r['titulo_secretos']))
        for secreto in r['secretos']:
            p.append('      <li>%s</li>\n' % en_linea(secreto))
        p.append('    </ul>\n  </section>\n')

    if r['faltan']:
        p.append('\n  <aside class="banda pendiente"><div>\n    <h3>Falta por anotar</h3>\n    <ul>\n')
        for falta in r['faltan']:
            p.append('      <li>%s</li>\n' % en_linea(falta))
        p.append('    </ul>\n  </div></aside>\n')

    if r['fotos'] or r['cuaderno']:
        p.append('\n  <section class="banda original">\n    <h2>%s</h2>\n' % esc(r['titulo_original']))
        if r['fotos']:
            p.append('    <div class="fotos">\n')
            for i, f in enumerate(r['fotos']):
                ancho, alto = medidas(AQUI / r['carpeta'] / f['archivo'])
                tam = ' width="%d" height="%d"' % (ancho, alto) if ancho else ''
                flojo = ' loading="lazy"'
                p.append(
                    '      <figure>\n'
                    '        <a href="%s"><img src="%s"%s%s alt="%s"></a>\n'
                    '        <figcaption>%s</figcaption>\n'
                    '      </figure>\n' % (ruta + esc(f['archivo']), ruta + esc(f['archivo']), tam, flojo, esc(f['alt']), esc(f['pie'])))
            p.append('    </div>\n')
        if r['cuaderno']:
            p.append('    <h3>Transcripción</h3>\n    <div class="hoja">\n')
            for bloque in r['cuaderno']:
                p.append('      <p>%s</p>\n' % '<br>\n        '.join(en_linea(l) for l in bloque))
            p.append('    </div>\n')
        p.append('  </section>\n')

    p.append('\n  <footer>\n')
    for nota in r['notas']:
        p.append('    <p>%s</p>\n' % en_linea(nota))
    p.append('    <p><a href="%sreceta.txt">La receta en texto plano</a></p>\n  </footer>\n</article>\n' % ruta)
    return ''.join(p)


def pagina_receta(r):
    d = r['datos']
    quien = r['autor']
    titulo = r['titulo'] + (' de ' + quien if quien else '')
    descripcion = '%s%s%s. Con la foto del original y su transcripción.' % (
        r['titulo'],
        ', receta de ' + quien if quien else '',
        ' (' + d['Año'] + ')' if d.get('Año') else '')
    return pagina(titulo, descripcion, 'receta.txt', CSS + CSS_RECETA, cuerpo_receta(r),
                  JS_PORCIONES if r['base'] else '',
                  compartir(titulo, descripcion, r['carpeta'] + '/',
                            r['carpeta'] + '/' + r['miniatura'] if r['miniatura'] else ''), '../')


def medidas(archivo):
    """Ancho y alto de un JPEG o PNG, para que la página no brinque al cargar la foto."""
    try:
        b = archivo.read_bytes()
    except OSError:
        return 0, 0
    if b[:8] == b'\x89PNG\r\n\x1a\n':
        return int.from_bytes(b[16:20], 'big'), int.from_bytes(b[20:24], 'big')
    i = 2
    while i + 9 < len(b) and b[i] == 0xFF:
        marca, largo = b[i + 1], int.from_bytes(b[i + 2:i + 4], 'big')
        if 0xC0 <= marca <= 0xCF and marca not in (0xC4, 0xC8, 0xCC):
            return int.from_bytes(b[i + 7:i + 9], 'big'), int.from_bytes(b[i + 5:i + 7], 'big')
        i += 2 + largo
    return 0, 0


def sin_acentos(texto):
    return ''.join(c for c in unicodedata.normalize('NFD', texto) if unicodedata.category(c) != 'Mn')


def cuerpo_indice(recetas, liga='%s/'):
    """La portada y las tarjetas. liga dice a dónde lleva cada tarjeta."""
    p = []
    p.append('  <header class="portada">\n    <h1>Recetas de la familia</h1>\n')
    p.append('    <p>Cada receta guarda la foto del original, su transcripción '
             'y una versión lista para cocinar, que se ajusta al número de personas.</p>\n')
    p.append('    <input id="buscar" type="search" placeholder="Busca por nombre o ingrediente" '
             'aria-label="Buscar recetas por nombre, persona o ingrediente" autocomplete="off" hidden>\n    %s\n  </header>\n' % MESA)

    def fila(por, valores, nombre, cara=False):
        p.append('    <div class="fila" role="group" aria-label="%s">\n' % nombre)
        for v in valores:
            p.append('      <button type="button" data-por="%s" data-valor="%s" aria-pressed="false">%s%s</button>\n' % (
                por, esc(v), '<span class="cara" aria-hidden="true">%s</span>' % esc(iniciales(v)) if cara else '', esc(v)))
        p.append('    </div>\n')

    p.append('  <div class="filtros" id="filtros" hidden>\n')
    fila('tipo', sorted({r['tipo'] for r in recetas}, key=lambda t: sin_acentos(t).lower()), 'Ver por tipo')
    fila('persona', sorted({r['persona'] for r in recetas}, key=lambda t: sin_acentos(t).lower()), 'Ver por persona', True)
    p.append('  </div>\n')
    p.append('  <p class="cuenta" id="cuenta" aria-live="polite">%d %s</p>\n\n' % (len(recetas), 'receta' if len(recetas) == 1 else 'recetas'))
    p.append('  <ul id="lista">\n')
    # Primero las que ya tienen foto del platillo; luego por tipo y nombre.
    orden = sorted(recetas, key=lambda r: (not r['miniatura'], sin_acentos(r['tipo']).lower(), sin_acentos(r['titulo']).lower()))
    for r in orden:
        d = r['datos']
        dato = ' · '.join(x for x in (d.get('Año', ''), d.get('Rinde', '')) if x)
        buscar = ' '.join([r['titulo'], r['autor'], r['tipo'], d.get('Año', '')] + r['buscar'])
        fondo, imagen = imagen_de(r, r['miniatura'], r['carpeta'] + '/')
        imagen = re.sub(r' alt="[^"]*"', ' alt=""', imagen)
        p.append(
            '    <li data-tipo="%s" data-persona="%s" data-buscar="%s"><a href="%s">'
            '<span class="foto"%s>%s<span class="tipo">%s</span></span>'
            '<span class="nombre">%s</span><span class="dato">%s</span><span class="dato">%s</span></a></li>\n'
            % (esc(r['tipo']), esc(r['persona']), esc(buscar), liga % esc(r['carpeta']),
               ' style="background:%s"' % fondo if fondo else '', imagen, esc(r['tipo']),
               esc(r['titulo']), esc(r['autor']), esc(dato)))
    p.append('    <li class="vacio" id="vacio" hidden>Ninguna receta coincide con esa búsqueda.</li>\n  </ul>\n')
    return ''.join(p)


def pagina_indice(recetas):
    descripcion = 'Las recetas de la familia: la foto del original, su transcripción y una versión lista para cocinar.'
    con_foto = [r for r in recetas if r['miniatura']]
    imagen = con_foto[0]['carpeta'] + '/' + con_foto[0]['miniatura'] if con_foto else ''
    return pagina('Recetas de la familia', descripcion, 'cada receta.txt', CSS + CSS_INDICE, cuerpo_indice(recetas), JS_INDICE,
                  compartir('Recetas de la familia', descripcion, '', imagen))


def main():
    carpetas = sorted(c for c in AQUI.iterdir() if c.is_dir() and (c / 'receta.txt').exists())
    if not carpetas:
        print('No encontré ninguna carpeta con receta.txt en', AQUI)
        return 1
    recetas = []
    try:
        for carpeta in carpetas:
            r = leer_receta(carpeta)
            (carpeta / 'index.html').write_text(pagina_receta(r), encoding='utf-8')
            recetas.append(r)
            print('  %s  ->  %s/index.html' % (r['titulo'], carpeta.name))
    except ErrorDeReceta as e:
        print('ERROR:', e)
        return 1
    (AQUI / 'index.html').write_text(pagina_indice(recetas), encoding='utf-8')
    print('  Índice con %d %s  ->  index.html' % (len(recetas), 'receta' if len(recetas) == 1 else 'recetas'))
    return 0


if __name__ == '__main__':
    sys.exit(main())
