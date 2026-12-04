#!/usr/bin/perl
# =====================================================================================
# extraer_figura_nodo_flex.pl
#
# Regenera  sitio/figuras/nodo-flex.js  (datos + SVG de la figura isométrica de Nodo Flex)
# a partir de la web de referencia v10, que queda en solo lectura.
#
# POR QUÉ EXISTE
#   La figura se hizo con el kit de la skill anatomy-style y Node. En esta máquina no hay
#   ni kit ni Node, así que la figura NO se puede volver a dibujar: se migra el SVG ya
#   compilado y sus datos, tal cual. Este script no dibuja nada ni cambia una coordenada.
#
# QUÉ LEE (nunca escribe ahí)
#   <ref>/fuentes/nodo10.mjs          STEPS (31 pasos, con su dato y su duración), GROUPS (capas)
#   <ref>/fuentes/nodopages.mjs       KEY (ficha técnica)
#   <ref>/sitio/index.html            SVG de la home: base + piezas .pt (data-g, data-t0, data-t1)
#                                     + vehículos .veh (data-tr); CSS compilado con los
#                                     desplazamientos de la vista explotada; VX, VY y L
#   <ref>/sitio/proyectos/nodo.html   <g class="mods"> con los 24 módulos
#
# QUÉ ESCRIBE
#   <sitio>/figuras/nodo-flex.js      window.ZLT_FIGURAS['nodo-flex'] = { ... , svg: '<svg…>' }
#
# CONTROLES QUE HACE (si alguno falla, corta sin escribir)
#   - START y TOTAL calculados desde STEPS coinciden con los del JS compilado.
#   - Las piezas de la nave terminada (.pt sin data-t1 de la home) son, byte a byte y en el
#     mismo orden de pintado, las .pg de proyectos/nodo.html; la base también es idéntica.
#     Por eso la capa de módulos de nodo.html registra sobre el SVG de la home.
#   - Hay 31 pasos, 24 módulos y un desplazamiento de explosión por cada capa de EXPLODE.
#
# USO (Git Bash, perl 5 con JSON::PP; no necesita nada más)
#   perl extraer_figura_nodo_flex.pl
#   perl extraer_figura_nodo_flex.pl --ref "<carpeta web_v10>" --out "<ruta nodo-flex.js>"
#   perl extraer_figura_nodo_flex.pl --verificar      # corre los controles y no escribe
#
#   Sin argumentos toma las rutas del proyecto:
#     ref = ../../../_referencias/web_v10      (relativa a esta carpeta)
#     out = ../../sitio/figuras/nodo-flex.js
#
# QUÉ NO SALE DE LA REFERENCIA (está escrito acá, a propósito)
#   - La fila "Modulación" de la ficha técnica: reemplaza a la fila "Módulos / Desde 600 m²"
#     de la v10. El brochure publicado "Nodo Flex Empresas" (p. 11) fija un mínimo de
#     3.600 m²; los 600 m² son el módulo estructural del cómputo.
#   - modulos.minimo = 6 (6 × 600 m² = 3.600 m²). En la v10 el selector empezaba en 1.
#   - tira: los 8 pasos que cuentan la obra en la tira impresa.
#   - acento #0026A3 (el azul de marca del proyecto; en la v10 es la variable --azul).
#   - silueta: se calcula acá a partir de las coordenadas del SVG (no es un dato de obra).
#   - fuentes y deducidas: redactadas a partir de los comentarios de nodo10.mjs y de LEEME.md.
#   Nunca se agregan precios, montos, porcentajes de avance ni condiciones comerciales.
# =====================================================================================
use strict;
use warnings;
use utf8;
use FindBin qw($Bin);
use File::Basename qw(dirname);
use File::Path qw(make_path);
use JSON::PP;

binmode(STDOUT, ':encoding(UTF-8)');
binmode(STDERR, ':encoding(UTF-8)');

my $ref = "$Bin/../../../_referencias/web_v10";
my $out = "$Bin/../../sitio/figuras/nodo-flex.js";
my $solo_verificar = 0;
while (@ARGV) {
  my $a = shift @ARGV;
  if    ($a eq '--ref')       { $ref = shift @ARGV; }
  elsif ($a eq '--out')       { $out = shift @ARGV; }
  elsif ($a eq '--verificar') { $solo_verificar = 1; }
  else { die "Argumento desconocido: $a\nUso: perl extraer_figura_nodo_flex.pl [--ref carpeta] [--out archivo] [--verificar]\n"; }
}

sub leer {
  my ($ruta) = @_;
  open(my $fh, '<:raw:encoding(UTF-8)', $ruta) or die "No se puede leer $ruta: $!\n";
  local $/; my $t = <$fh>; close $fh;
  $t =~ s/\r\n/\n/g;
  return $t;
}
sub f2 { my $n = sprintf('%.2f', $_[0]); $n =~ s/0+$// if $n =~ /\./; $n =~ s/\.$//; return $n + 0; }
sub fallar { die "CONTROL FALLIDO: $_[0]\n"; }

my $json = JSON::PP->new->allow_nonref->canonical(0);

# ---------------------------------------------------------------- 1. pasos y capas (nodo10.mjs)
my $mjs = leer("$ref/fuentes/nodo10.mjs");
my $cadena = qr/"((?:[^"\\]|\\.)*)"/;

my ($bloque_pasos) = $mjs =~ /export const STEPS = \[\n(.*?)\n\];/s or fallar('no se encontró STEPS en nodo10.mjs');
my @pasos;
for my $l (split /\n/, $bloque_pasos) {
  next unless $l =~ /\S/;
  $l =~ /^\s*\[$cadena,\s*$cadena,\s*([\d.]+)\],?\s*$/ or fallar("línea de STEPS que no se entiende: $l");
  push @pasos, { nombre => $json->decode(qq{"$1"}), dato => $json->decode(qq{"$2"}), dur => $3 + 0 };
}
fallar('se esperaban 31 pasos y hay ' . scalar(@pasos)) unless @pasos == 31;

# START y TOTAL, igual que en nodo10.mjs: let acc = 0.6; START = STEPS.map(d => { s = acc; acc += d; return s }); TOTAL = acc + 0.4
my $acc = 0.6; my @inicio;
for my $p (@pasos) { push @inicio, f2($acc); $acc += $p->{dur}; }
my $total = f2($acc + 0.4);

my ($bloque_capas) = $mjs =~ /export const GROUPS = \[\n(.*?)\n\];/s or fallar('no se encontró GROUPS en nodo10.mjs');
my @capas;
for my $l (split /\n/, $bloque_capas) {
  next unless $l =~ /\S/;
  $l =~ /^\s*\[$cadena,\s*$cadena,\s*$cadena\],?\s*$/ or fallar("línea de GROUPS que no se entiende: $l");
  push @capas, { id => $1, nombre => $json->decode(qq{"$2"}), dato => $json->decode(qq{"$3"}) };
}
# El GROUPS de la v10 no declara todos los grupos que reparte su groupOf(): las piezas de los cinco primeros pasos
# (replanteo, suelo vegetal, relleno, obrador, murete y cerco) salen con data-g="terreno" y «terreno» no figura como
# capa. Resultado: esas 125 piezas se ven siempre y no hay botón para sacarlas, al revés que en todas las figuras con
# modelo, donde «terreno» SÍ es capa. Se completan acá, en el orden de groupOf, que es el de obra, así que las que
# faltan son las primeras. El rótulo es el id con mayúscula y el dato queda vacío a propósito: el texto de una capa es
# contenido y sale de una fuente, no de este script.
my ($group_of) = $mjs =~ /(function groupOf\(.*?\n\})/s or fallar('no se encontró groupOf en nodo10.mjs');
my (@orden_grupos, %visto_grupo);
# solo los `return "grupo"` directos: en el ternario del final la comparación es contra "mid", que es una capa de
# pintado y no un grupo. Los grupos del ternario ya están declarados; si alguno no lo estuviera, lo marca el banco.
while ($group_of =~ /return\s+"([a-z]+)"/g) { push @orden_grupos, $1 unless $visto_grupo{$1}++; }
# Rótulos de las capas que hay que agregar. El dato sale de los pasos que la v10 reparte a ese grupo (los cinco
# primeros de su STEPS: replanteo, 12.858 m³ de suelo vegetal, 17.040 m³ de relleno compactado, obrador, y 266 m de
# cerco sobre murete): ningún número está inventado. La redacción sí es una DECISIÓN PRESTADA del 19/11 (el texto de
# una capa es contenido, lo escribe Manuel) — ver Decisiones_prestadas_2026-11-19.md. Un id sin rótulo acá queda con
# el id en mayúscula y el dato vacío, que es válido.
my %ROTULO = (
  terreno => ['Terreno y cerco', 'Retiro de 12.858 m³ de suelo vegetal y 17.040 m³ de relleno compactado; 266 m de cerco sobre murete.'],
);
my %es_capa = map { $_->{id} => 1 } @capas;
my @capas_faltantes = grep { !$es_capa{$_} } @orden_grupos;
for my $g (reverse @capas_faltantes) {
  my $r = $ROTULO{$g};
  unshift @capas, { id => $g, nombre => $r ? $r->[0] : ucfirst($g), dato => $r ? $r->[1] : '' };
}
warn "aviso: groupOf reparte grupos que GROUPS no declara; se agregan como capa: @capas_faltantes\n" if @capas_faltantes;

my ($explode_m) = $mjs =~ /export const EXPLODE = \{([^}]*)\}/ or fallar('no se encontró EXPLODE en nodo10.mjs');
my @capas_explode = $explode_m =~ /(\w+)\s*:/g;

# ---------------------------------------------------------------- 2. ficha técnica (nodopages.mjs)
my $pag = leer("$ref/fuentes/nodopages.mjs");
my ($key_txt) = $pag =~ /const KEY = (\[\[.*?\]\]);/s or fallar('no se encontró KEY en nodopages.mjs');
my $ficha = $json->decode($key_txt);
my $reemplazos = 0;
for my $fila (@$ficha) {
  if ($fila->[0] eq 'Módulos') { @$fila = ('Modulación', '≥ 3.600 m²', 'Estructura preparada para subdivisión'); $reemplazos++; }
}
fallar('no apareció la fila "Módulos" de KEY para reemplazar') unless $reemplazos == 1;

my @preajustes = ([6, '3.600 m²'], [10, '6.000 m²'], [12, '7.200 m²'], [16, '9.600 m²'], [24, 'Nave completa']);
my $nota_mod = 'Cada módulo tiene 600 m², con portón y servicios propios. Los espacios son representativos y se adaptan a cada operador.';
fallar('los preajustes del selector no coinciden con nodopages.mjs') unless index($pag, '[[6, "3.600 m²"], [10, "6.000 m²"], [12, "7.200 m²"], [16, "9.600 m²"], [24, "Nave completa"]]') >= 0;
fallar('la nota de módulos no coincide con nodopages.mjs') unless index($pag, $nota_mod) >= 0;

# ---------------------------------------------------------------- 3. SVG de la home (index.html)
my $home = leer("$ref/sitio/index.html");
my ($svg_abre, $svg_cuerpo) = $home =~ /(<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" class="iso-svg" viewBox="0 0 1600 720"[^>]*>)(.*?)<\/svg>/s
  or fallar('no se encontró el SVG 1600x720 de Nodo Flex en index.html');
my ($etiqueta) = $svg_abre =~ /aria-label="([^"]*)"/;
my ($base, $piezas, $vehiculos) = $svg_cuerpo =~ /^(.*?)<a href="proyectos\/nodo\.html" aria-label="Ver Nodo Flex">(.*)<\/a>(.*)$/s
  or fallar('el SVG de la home no tiene la forma base + <a>piezas</a> + vehículos');
my @pt = split /(?=<g class="pt" )/, $piezas;
fallar('hay texto antes de la primera pieza') unless $pt[0] =~ /^<g class="pt" /;
my (%por_capa, @terminada);
for my $p (@pt) {
  $p =~ /^<g class="pt" data-g="([a-z]+)" data-t0="[\d.]+"( data-t1="[\d.]+")?>(.*)<\/g>$/s or fallar('pieza con forma inesperada: ' . substr($p, 0, 120));
  $por_capa{$1}++;
  push @terminada, [$1, $3] unless $2;
}
my @veh = split /(?=<g class="veh" )/, $vehiculos;
for my $v (@veh) { $v =~ /^<g class="veh" data-tr='\{[^']*\}'>.*<\/g>$/s or fallar('vehículo con forma inesperada: ' . substr($v, 0, 120)); }

# constantes del JS compilado
my ($vx_t, $vy_t) = $home =~ /const VX = \[([^\]]+)\], VY = \[([^\]]+)\];/ or fallar('no se encontraron VX y VY en index.html');
my @vx = map { $_ + 0 } split /,/, $vx_t;
my @vy = map { $_ + 0 } split /,/, $vy_t;
my ($start_t, $total_c, $largo) = $home =~ /START = \[([^\]]+)\], TOTAL = ([\d.]+), L = (\d+);/ or fallar('no se encontraron START, TOTAL y L en index.html');
my @start_c = map { $_ + 0 } split /,/, $start_t;
fallar("TOTAL calculado ($total) distinto del compilado ($total_c)") unless abs($total - $total_c) < 0.005;
fallar('START calculado distinto del compilado') unless @start_c == @inicio && !grep { abs($start_c[$_] - $inicio[$_]) > 0.005 } 0 .. $#inicio;

# desplazamientos de la vista explotada, ya proyectados a px de pantalla (CSS compilado)
my %explotar;
while ($home =~ /\.lay\[data-explode\] \.pt\.on\[data-g="(\w+)"\],\.lay\[data-explode\] \.pg\[data-g="\w+"\]\{transform:translate\((-?[\d.]+)px,(-?[\d.]+)px\)\}/g) {
  $explotar{$1} = [$2 + 0, $3 + 0];
}
for my $g (@capas_explode) { fallar("falta el desplazamiento de explosión de la capa $g") unless $explotar{$g}; }
fallar('hay desplazamientos de explosión de capas que no están en EXPLODE') unless keys(%explotar) == @capas_explode;
# entrada de cada pieza (.pt sin .on), para dejar constancia: el valor vive en figura.css
my ($ent_x, $ent_y) = $home =~ /\.pt\{opacity:0;transform:translate\((-?[\d.]+)px,(-?[\d.]+)px\)/ or fallar('no se encontró la regla .pt del CSS compilado');

# ---------------------------------------------------------------- 4. capa de módulos (nodo.html) y control cruzado
my $proy = leer("$ref/sitio/proyectos/nodo.html");
my ($pcuerpo) = $proy =~ /<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" class="iso-svg" viewBox="0 0 1600 720"[^>]*>(.*?)<\/svg>/s
  or fallar('no se encontró el SVG 1600x720 en proyectos/nodo.html');
my ($pbase, $ppiezas, $mods) = $pcuerpo =~ /^(.*?)(<g class="pg" .*)(<g class="mods">.*<\/g>)$/s
  or fallar('el SVG de nodo.html no tiene la forma base + .pg + <g class="mods">');
my @modulos = $mods =~ /(<path class="mod" data-m="\d+" d="[^"]+"\/>)/g;
fallar('se esperaban 24 módulos y hay ' . scalar(@modulos)) unless @modulos == 24;
fallar('la base de nodo.html no es idéntica a la de la home') unless $pbase eq $base;
my @pg = split /(?=<g class="pg" )/, $ppiezas;
fallar('la nave terminada de la home tiene ' . scalar(@terminada) . ' piezas y nodo.html ' . scalar(@pg)) unless @pg == @terminada;
for my $i (0 .. $#pg) {
  $pg[$i] =~ /^<g class="pg" data-g="([a-z]+)">(.*)<\/g>$/s or fallar("pieza .pg $i con forma inesperada");
  fallar("la pieza terminada $i no coincide entre la home y nodo.html") unless $1 eq $terminada[$i][0] && $2 eq $terminada[$i][1];
}

# ---------------------------------------------------------------- 5. un solo SVG
my $svg = '<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg" viewBox="0 0 1600 720" role="img" aria-label="' . $etiqueta . '">'
  . '<g class="base">' . $base . '</g>'
  . '<g class="pts">' . $piezas . '</g>'
  . '<g class="vehs">' . $vehiculos . '</g>'
  . $mods
  . '</svg>';
fallar('el SVG armado contiene un salto de línea') if $svg =~ /\n/;

# ---------------------------------------------------------------- 5b. silueta superior del dibujo
# Para cada franja vertical de 20 unidades del viewBox, la y más alta (el menor valor) que alcanza el dibujo en cualquier
# momento: base, todas las piezas en su lugar y corridas por la vista explotada, y los vehículos a lo largo de su recorrido.
# El componente la usa para saber si la tarjeta (arriba a la derecha) taparía el dibujo; no cambia ninguna coordenada.
my $SIL_PASO = 20;
my $SIL_N = int(1600 / $SIL_PASO);
my @silueta = (720) x $SIL_N;
sub sil_segmento {
  my ($x1, $y1, $x2, $y2) = @_;
  ($x1, $y1, $x2, $y2) = ($x2, $y2, $x1, $y1) if $x2 < $x1;
  my $i0 = int($x1 / $SIL_PASO); $i0 = 0 if $x1 < 0;
  my $i1 = int($x2 / $SIL_PASO);
  $i1 = $SIL_N - 1 if $i1 > $SIL_N - 1;
  for my $i ($i0 .. $i1) {
    my $a = $i * $SIL_PASO; $a = $x1 if $a < $x1;
    my $b = ($i + 1) * $SIL_PASO; $b = $x2 if $b > $x2;
    next if $b < $a;
    my ($ya, $yb) = $x2 == $x1 ? ($y1, $y2) : ($y1 + ($y2 - $y1) * ($a - $x1) / ($x2 - $x1), $y1 + ($y2 - $y1) * ($b - $x1) / ($x2 - $x1));
    my $m = $ya < $yb ? $ya : $yb;
    $silueta[$i] = $m if $m < $silueta[$i];
  }
}
sub sil_trozo {
  my ($trozo, @corr) = @_;   # @corr: lista de [dx, dy]
  while ($trozo =~ / d="([^"]*)"/g) {
    my $d = $1; my (@p0, @p);
    while ($d =~ /([ML])(-?[\d.]+) (-?[\d.]+)|(Z)/g) {
      if (defined $4) { if (@p && @p0) { sil_segmento($p[0] + $_->[0], $p[1] + $_->[1], $p0[0] + $_->[0], $p0[1] + $_->[1]) for @corr; @p = @p0; } next; }
      if ($1 eq 'M') { @p0 = ($2, $3); @p = ($2, $3); next; }
      sil_segmento($p[0] + $_->[0], $p[1] + $_->[1], $2 + $_->[0], $3 + $_->[1]) for @corr;
      @p = ($2, $3);
    }
  }
  while ($trozo =~ /<circle[^>]* cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)"/g) {
    sil_segmento($1 - $3 + $_->[0], $2 - $3 + $_->[1], $1 + $3 + $_->[0], $2 - $3 + $_->[1]) for @corr;
  }
}
{
  (my $base_sin_halo = $base) =~ s/<path class="iso-halo"[^>]*\/>//g;
  sil_trozo($base_sin_halo, [0, 0]);
  for my $p (@pt) {
    my ($g) = $p =~ /^<g class="pt" data-g="([a-z]+)"/;
    my @corr = ([0, 0]);
    push @corr, $explotar{$g} if $explotar{$g} && ($explotar{$g}[0] || $explotar{$g}[1]);
    sil_trozo($p, @corr);
  }
  for my $v (@veh) {
    my ($y) = $v =~ /"y":(-?[\d.]+)/;
    my @corr = map { my $x = $largo * $_ / 12; [$x * $vx[0] + $y * $vy[0], $x * $vx[1] + $y * $vy[1]] } 0 .. 12;
    sil_trozo($v, @corr);
  }
  @silueta = map { int($_) } @silueta;
}

# ---------------------------------------------------------------- 6. textos que no salen del código de la v10
my @fuentes = (
  'Brochure «Nodo Flex Empresas»: datos de la nave y de la ficha técnica. La modulación mínima de 3.600 m² está en la página 11.',
  'Cómputo «1. NODO_Computo_Nave_Flex.rev2»: las cantidades de cada paso y de cada capa. Solo cantidades, sin precios.',
  'Fotos de obra: el orden real de montaje.',
  'Web ZLT v10 (fuentes/nodo10.mjs y fuentes/nodopages.mjs): modelo en metros, pasos, capas y dibujo compilado, migrados sin redibujar.',
);
my @deducidas = (
  'Planta de 240 × 60 m: deducida de 14.400 m², 24 módulos de 600 m², luces de 20 m y largo libre de 59,16 m. No está leída de un plano.',
  'Pórticos cada 6,67 m (36 vanos en 240 m): separación deducida.',
  'Fachada: tomada de los renders, no de un plano.',
  'Módulo de 600 m²: es el módulo estructural del cómputo (10 m de frente por 60 m de fondo).',
);
my @tira = (2, 7, 9, 12, 15, 20, 27, 30); # índices de paso (desde 0) que cuentan la obra en la tira impresa

# ---------------------------------------------------------------- 7. salida
sub c { return $json->encode($_[0]); }                      # compacto
sub lista { my ($items, $sang) = @_; return "[\n" . join(",\n", map { $sang . '  ' . c($_) } @$items) . "\n$sang]"; }
sub obj_ordenado { my ($pares) = @_; my @o; for (my $i = 0; $i < @$pares; $i += 2) { push @o, c($pares->[$i]) . ': ' . c($pares->[$i + 1]); } return '{ ' . join(', ', @o) . ' }'; }

my @lin;
push @lin, '/* Nodo Flex: datos y SVG de la figura isométrica (estilo anatomy), migrados de la web ZLT v10.';
push @lin, '   GENERADO por trabajo/herramientas/extraer_figura_nodo_flex.pl. No editar a mano: corregir el script y volver a correrlo.';
push @lin, '   El SVG es el compilado de la v10, sin redibujar. Cantidades del cómputo de obra; sin precios ni porcentajes de avance. */';
push @lin, 'window.ZLT_FIGURAS = window.ZLT_FIGURAS || {};';
push @lin, "window.ZLT_FIGURAS['nodo-flex'] = {";
push @lin, '  "id": "nodo-flex", "proyecto": "nodo-flex", "titulo": "Nodo Flex",';
push @lin, '  "acento": "#0026A3",';
push @lin, '  "acentoCaras": ["#2142B5", "#0B2A8F"],';
push @lin, '  "vista": { "w": 1600, "h": 720 },';
push @lin, '  "pasos": [' . "\n" . join(",\n", map { '    ' . obj_ordenado([nombre => $_->{nombre}, dato => $_->{dato}, dur => $_->{dur}]) } @pasos) . "\n  ],";
push @lin, '  "inicio": ' . c(\@inicio) . ',';
push @lin, '  "total": ' . c($total) . ',';
push @lin, '  "capas": [' . "\n" . join(",\n", map { '    ' . obj_ordenado([id => $_->{id}, nombre => $_->{nombre}, dato => $_->{dato}]) } @capas) . "\n  ],";
push @lin, '  "explotar": ' . obj_ordenado([map { ($_ => $explotar{$_}) } @capas_explode]) . ',';
push @lin, '  "vx": ' . c(\@vx) . ', "vy": ' . c(\@vy) . ', "largo": ' . c($largo + 0) . ',';
push @lin, '  "modulos": {';
push @lin, '    "cantidad": 24, "m2": 600, "portonPorModulo": 1, "minimo": 6,';
push @lin, '    "preajustes": ' . c(\@preajustes) . ',';
push @lin, '    "etiquetas": ' . c(['Módulos', 'Superficie', 'Portones de 4 × 5 m']) . ',';
push @lin, '    "nota": ' . c($nota_mod);
push @lin, '  },';
push @lin, '  "fichaTecnica": ' . lista($ficha, '  ') . ',';
push @lin, '  "tira": ' . c(\@tira) . ',';
push @lin, '  "corte": ' . c('Desde x = 220 m la nave queda en corte (sin cubierta) para ver el interior.') . ',';
push @lin, '  "textos": {';
push @lin, '    "intro": ' . c('Nodo Flex se arma en 31 pasos, en el orden real de obra. Las cantidades salen del cómputo de obra.') . ',';
push @lin, '    "capasTitulo": ' . c('Desarmá la nave') . ',';
push @lin, '    "capasAyuda": ' . c('Tocá una capa para sacarla o ponerla, o explotá la nave para ver cómo se compone.') . ',';
push @lin, '    "explotada": ' . c('La cubierta y la estructura suben y la fachada se adelanta.') . ',';
push @lin, '    "modulosTitulo": ' . c('Armá tu módulo');
push @lin, '  },';
push @lin, '  "silueta": { "paso": ' . $SIL_PASO . ', "arriba": ' . c(\@silueta) . ' },';
push @lin, '  "fuentes": ' . lista(\@fuentes, '  ') . ',';
push @lin, '  "deducidas": ' . lista(\@deducidas, '  ') . ',';
push @lin, '  "svg": ' . c($svg);
push @lin, '};';
@lin = grep { defined } @lin;
my $salida = join("\n", @lin) . "\n";
# U+2028 y U+2029 rompen un literal de cadena en motores viejos; no deberían aparecer, pero se escapan igual
$salida =~ s/\x{2028}/\\u2028/g; $salida =~ s/\x{2029}/\\u2029/g;

my $resumen = sprintf(
  "pasos: %d | total: %s s | capas: %d | piezas .pt: %d (terminada: %d) | vehículos: %d | módulos: %d | entrada .pt: translate(%spx,%spx)\n" .
  "piezas por capa: %s\nexplotar: %s\nSVG: %d caracteres",
  scalar(@pasos), $total, scalar(@capas), scalar(@pt), scalar(@terminada), scalar(@veh), scalar(@modulos), $ent_x, $ent_y,
  join(', ', map { "$_ $por_capa{$_}" } sort keys %por_capa),
  join(', ', map { "$_ [$explotar{$_}[0], $explotar{$_}[1]]" } @capas_explode),
  length($svg));
print "Controles: todos bien.\n$resumen\n";

if ($solo_verificar) { print "Modo --verificar: no se escribió nada.\n"; exit 0; }
make_path(dirname($out)) unless -d dirname($out);
open(my $oh, '>:raw:encoding(UTF-8)', $out) or die "No se puede escribir $out: $!\n";
print $oh $salida; close $oh;
printf "Escrito: %s (%d bytes)\n", $out, -s $out;
