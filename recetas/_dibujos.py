# -*- coding: utf-8 -*-
"""Dibujos para las recetas que todavía no tienen foto del platillo.

Cada receta.txt puede decir "Dibujo: elote" (o cualquiera de ESCENAS). Cuando la
receta tiene platillo-chica.jpg, sale la foto y el dibujo ya no se usa.
"""
import math


def _gajos(cx, cy, r, cuantos, color):
    p = []
    for i in range(cuantos):
        a = 2 * math.pi * i / cuantos
        b = a + 2 * math.pi / cuantos
        g = .1
        p.append('M%.1f %.1fL%.1f %.1fA%d %d 0 0 1 %.1f %.1fZ' % (
            cx + 6 * math.cos((a + b) / 2), cy + 6 * math.sin((a + b) / 2),
            cx + r * math.cos(a + g), cy + r * math.sin(a + g), r, r,
            cx + r * math.cos(b - g), cy + r * math.sin(b - g)))
    return '<path d="%s" fill="%s" stroke="%s" stroke-width="5" stroke-linejoin="round"/>' % (''.join(p), color, color)


def _semillas(cx, cy, r, cuantas):
    s = []
    for i in range(cuantas):
        a = 360 * i / cuantas
        s.append('<ellipse cx="%d" cy="%d" rx="9" ry="4" transform="rotate(%d %d %d)"/>' % (cx + r, cy, a, cx, cy))
    return ''.join(s)


# Cada pieza vive en su propio cuadro. La luz viene de arriba a la izquierda.
SIMBOLOS = (
    '<svg class="piezas" width="0" height="0" aria-hidden="true" focusable="false"><defs>'
    '<pattern id="granos" width="20" height="18" patternUnits="userSpaceOnUse">'
    '<rect width="20" height="18" fill="#D98200"/><rect x="1.5" y="1.5" width="17" height="15" rx="6" fill="#FFC727"/>'
    '<rect x="4" y="3.5" width="8" height="4.5" rx="2.2" fill="#FFE994"/></pattern>'
    '<clipPath id="c-elote"><path d="M70 4C104 14 122 92 120 188C119 250 102 300 70 306C38 300 21 250 20 188C18 92 36 14 70 4Z"/></clipPath>'
    '<clipPath id="c-camaron"><path d="M176 52C120 6 24 38 18 130C14 200 74 240 132 226L128 178C96 182 72 164 74 130C76 98 110 90 150 100C182 106 200 74 176 52Z"/></clipPath>'
    '<clipPath id="c-calabacita"><rect x="6" y="26" width="308" height="92" rx="46"/></clipPath>'

    # Elote con hojas
    '<symbol id="p-elote" viewBox="0 0 140 360">'
    '<g clip-path="url(#c-elote)"><rect width="140" height="310" fill="url(#granos)"/>'
    '<path d="M86 0C130 60 130 260 84 310H140V0Z" fill="#A85400" opacity=".28"/></g>'
    '<path d="M70 352C26 338 -4 270 6 168C30 206 52 262 70 352Z" fill="#3C9A4A"/>'
    '<path d="M70 352C114 338 144 270 134 168C110 206 88 262 70 352Z" fill="#1F7A3C"/>'
    '<path d="M70 354C40 318 42 262 62 214C92 258 98 316 70 354Z" fill="#62B94F"/>'
    '<path d="M66 340C58 306 58 268 62 236" fill="none" stroke="#3C9A4A" stroke-width="3" stroke-linecap="round"/>'
    '</symbol>'

    # Chile ancho
    '<symbol id="p-chile" viewBox="0 0 200 330">'
    '<path d="M104 70C112 44 108 26 88 10" fill="none" stroke="#5E7A2E" stroke-width="15" stroke-linecap="round"/>'
    '<path d="M104 62C150 48 190 78 184 140C178 208 142 262 112 312C104 326 92 322 90 306C82 246 18 212 18 138C18 78 58 50 104 62Z" fill="#8E1B1F"/>'
    '<path d="M132 60C176 70 190 100 184 140C178 208 142 262 112 312C108 320 102 322 98 319C126 252 160 170 132 60Z" fill="#5C0E16"/>'
    '<path d="M62 92C40 120 52 158 76 190M88 100C78 140 98 190 106 236M118 96C130 130 128 170 122 200" fill="none" stroke="#5C0E16" stroke-width="7" stroke-linecap="round"/>'
    '<path d="M44 102C34 122 36 146 46 166" fill="none" stroke="#D2544A" stroke-width="9" stroke-linecap="round"/>'
    '<path d="M66 66C84 46 124 46 144 66C126 78 84 80 66 66Z" fill="#74923A"/>'
    '</symbol>'

    # Calabacita entera
    '<symbol id="p-calabacita" viewBox="0 0 350 140">'
    '<path d="M300 58H338C346 58 346 86 338 86H300Z" fill="#8FAE4A"/>'
    '<g clip-path="url(#c-calabacita)"><rect y="20" width="330" height="110" fill="#3F9B45"/>'
    '<path d="M0 46C90 34 220 34 330 46V56C220 46 90 46 0 56ZM0 74C90 68 220 68 330 74V82C220 78 90 78 0 82Z" fill="#8CCB62"/>'
    '<path d="M0 94C90 92 230 92 330 90V130H0Z" fill="#23703A"/></g></symbol>'

    # Rodaja de calabacita
    '<symbol id="p-rodaja" viewBox="0 0 140 140"><circle cx="70" cy="70" r="66" fill="#23703A"/>'
    '<circle cx="70" cy="70" r="58" fill="#EAF3B0"/><circle cx="70" cy="70" r="38" fill="#D3E384"/>'
    '<g fill="#FBFBE0">' + _semillas(70, 70, 25, 8) + '</g></symbol>'

    # Medio limón
    '<symbol id="p-limon" viewBox="0 0 160 160"><circle cx="80" cy="80" r="76" fill="#3E8E2F"/>'
    '<circle cx="80" cy="80" r="68" fill="#F1F7C4"/>' + _gajos(80, 80, 56, 9, '#A9D43A') + '</symbol>'

    # Camarón
    '<symbol id="p-camaron" viewBox="0 0 220 260">'
    '<path d="M128 180C160 168 190 176 206 196C184 204 168 206 150 206C176 214 190 230 194 252C164 254 138 242 124 222Z" fill="#E2502F"/>'
    '<g clip-path="url(#c-camaron)"><rect width="220" height="260" fill="#FF8F6B"/>'
    '<path d="M18 130C14 200 74 240 132 226V206C80 214 40 180 40 128C42 90 70 58 104 50L96 20C40 30 20 80 18 130Z" fill="#FFB899"/>'
    '<path d="M146 20C136 50 136 76 144 108M106 14C98 50 98 76 110 112M62 34C70 64 78 86 92 112M24 80C44 92 60 104 84 120M8 136C36 136 56 136 84 134M22 190C44 178 62 166 88 152M62 230C72 208 84 190 100 166" fill="none" stroke="#E2502F" stroke-width="7"/></g>'
    '</symbol>'

    # Plato de caldo, visto de arriba
    '<symbol id="p-caldo" viewBox="0 0 320 320"><circle cx="160" cy="160" r="156" fill="#FFFDF6"/>'
    '<circle cx="160" cy="160" r="138" fill="none" stroke="#1F4FA8" stroke-width="12" stroke-dasharray="5 21.9" stroke-linecap="round"/>'
    '<circle cx="160" cy="160" r="116" fill="#A9321C"/><circle cx="160" cy="166" r="110" fill="#D9552B"/>'
    '<g fill="#6B3420"><rect x="88" y="104" width="62" height="48" rx="16" transform="rotate(-14 119 128)"/>'
    '<rect x="172" y="116" width="58" height="50" rx="16" transform="rotate(18 201 141)"/>'
    '<rect x="122" y="192" width="66" height="46" rx="16" transform="rotate(6 155 215)"/></g>'
    '<g fill="#9A5638"><rect x="92" y="104" width="44" height="18" rx="9" transform="rotate(-14 119 128)"/>'
    '<rect x="178" y="119" width="40" height="18" rx="9" transform="rotate(18 201 141)"/>'
    '<rect x="128" y="195" width="46" height="17" rx="8" transform="rotate(6 155 215)"/></g>'
    '<g fill="#DDEBA0" stroke="#3F9B45" stroke-width="7"><circle cx="150" cy="98" r="13"/><circle cx="96" cy="186" r="14"/><circle cx="214" cy="200" r="15"/></g>'
    '<g fill="#FFB44A"><circle cx="164" cy="168" r="7"/><circle cx="188" cy="92" r="5"/><circle cx="74" cy="150" r="5"/><circle cx="112" cy="226" r="6"/><circle cx="236" cy="166" r="5"/></g></symbol>'

    # Pan de elote, un cuadro cortado
    '<symbol id="p-pan" viewBox="0 0 320 240"><path d="M160 12L308 78L160 146L12 78Z" fill="#D98426"/>'
    '<path d="M160 22L284 78L160 134L36 78Z" fill="#F0A63C"/>'
    '<path d="M12 78L160 146V230L12 160Z" fill="#FFDC73"/><path d="M308 78L160 146V230L308 160Z" fill="#F2BB45"/>'
    '<g fill="#E9A92E"><circle cx="48" cy="122" r="6"/><circle cx="84" cy="146" r="5"/><circle cx="120" cy="158" r="7"/><circle cx="70" cy="170" r="5"/><circle cx="134" cy="196" r="5"/></g>'
    '<g fill="#D3922A"><circle cx="196" cy="156" r="6"/><circle cx="236" cy="142" r="5"/><circle cx="272" cy="122" r="6"/><circle cx="220" cy="180" r="5"/></g>'
    '<path d="M104 72L160 47L188 59" fill="none" stroke="#FFD27A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></symbol>'

    # Cazuela de barro, para lo que venga
    '<symbol id="p-cazuela" viewBox="0 0 340 230"><path d="M10 92C-6 62 34 48 48 74ZM330 92C346 62 306 48 292 74Z" fill="#8F3A1D"/>'
    '<path d="M24 74H316C316 160 262 222 170 222S24 160 24 74Z" fill="#C4562B"/>'
    '<path d="M210 74H316C316 160 262 222 170 222C150 222 132 219 116 213C190 200 214 140 210 74Z" fill="#9C3F1F"/>'
    '<ellipse cx="170" cy="72" rx="150" ry="40" fill="#E07C4A"/><ellipse cx="170" cy="74" rx="128" ry="29" fill="#6E2413"/>'
    '<ellipse cx="170" cy="80" rx="118" ry="21" fill="#E8A23A"/>'
    '<path d="M62 136C80 172 104 190 132 200" fill="none" stroke="#F0A27A" stroke-width="9" stroke-linecap="round"/></symbol>'
    '</defs></svg>'
)


def _pieza(cual, x, y, ancho, alto, giro=0):
    vuelta = ' transform="rotate(%d %d %d)"' % (giro, x + ancho / 2, y + alto / 2) if giro else ''
    return '<use href="#p-%s" x="%d" y="%d" width="%d" height="%d"%s/>' % (cual, x, y, ancho, alto, vuelta)


def _sombra(cx, cy, rx, ry, giro=0):
    return '<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="#000" opacity=".16" transform="rotate(%d %d %d)"/>' % (
        cx, cy, rx, ry, giro, cx, cy)


# nombre -> (color de fondo, dibujo en un cuadro de 400 x 400)
ESCENAS = {
    'chile-ancho': ('#FFC531', _sombra(170, 236, 78, 128, 24) + _pieza('chile', 40, 40, 200, 330, 24)
                    + _sombra(306, 246, 66, 112, -18) + _pieza('chile', 200, 82, 176, 290, -18)),
    'calabacita': ('#FF9152', _sombra(214, 306, 170, 40, -24) + _pieza('calabacita', 24, 210, 360, 144, -24)
                   + _pieza('elote', 70, -26, 136, 350, 30)
                   + _pieza('rodaja', 268, 52, 112, 112) + _pieza('rodaja', 14, 288, 104, 104)),
    'caldo': ('#A7D65A', _sombra(214, 218, 164, 160) + _pieza('caldo', 36, 36, 328, 328)),
    'camaron': ('#35B5C4', _sombra(196, 226, 116, 118) + _pieza('camaron', 62, 40, 260, 307, -8)
                + _pieza('limon', 254, 236, 170, 170) + _pieza('limon', -44, -34, 140, 140)),
    'pan-de-elote': ('#C0A8F8', _pieza('elote', 214, -44, 150, 386, 26)
                     + _sombra(178, 330, 160, 40) + _pieza('pan', 14, 130, 316, 237)),
    'cazuela': ('#FF8AB5', _sombra(200, 322, 150, 26) + _pieza('cazuela', 34, 104, 332, 225)),
}

POR_TIPO = {'Caldos': 'caldo', 'Mariscos': 'camaron'}


def escena(nombre, tipo):
    """(fondo, svg) para una receta. Si no dice cuál dibujo, se escoge por tipo."""
    fondo, dibujo = ESCENAS[nombre if nombre in ESCENAS else POR_TIPO.get(tipo, 'cazuela')]
    return fondo, '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">%s</svg>' % dibujo


# La mesa de la portada: todas las piezas juntas, cortadas por la orilla de abajo.
MESA = (
    '<svg class="mesa" viewBox="0 -16 900 346" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'
    + '<g class="izquierda">' + _pieza('chile', 34, 46, 196, 324, 16)
    + _pieza('calabacita', 150, 214, 330, 132, -12) + _pieza('rodaja', -20, 240, 112, 112) + '</g>'
    + _pieza('elote', 236, 6, 142, 366, -14)
    + _pieza('elote', 344, -8, 150, 386, 12)
    + _pieza('camaron', 486, 66, 216, 256, -6)
    + _pieza('limon', 440, 220, 140, 140)
    + _pieza('chile', 676, 34, 190, 314, -20)
    + _pieza('rodaja', 640, 236, 116, 116)
    + _pieza('limon', 806, 206, 150, 150)
    + '</svg>'
)
