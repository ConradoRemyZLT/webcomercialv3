#!/usr/bin/perl
# armar_catalogo.pl — arma por única vez sitio/js/catalogo.js y sitio/img/ a partir de la web ZLT v2.
#
# Origen de los datos (solo lectura):
#   - Textos, datos, botones, videos, recorridos y galerías: las 14 fichas de
#     REPO WEB ZLT V2/Home/html/ZLT-WEB-V2-home.html (la fuente con la que se publica la web),
#     relevadas a JSON (fichas-*.json) con las imágenes embebidas ya extraídas (ext/img/<hash>).
#   - Direcciones publicadas de los brochures: REPO WEB ZLT V2/tools/medios_wix.json.
#   - Alias, regiones, tipos de activo y modalidades: tabla %ATR de este archivo. Cada modalidad
#     cita la fuente que la respalda (ficha de la web o brochure y página).
#
# Uso (Git Bash):  perl armar_catalogo.pl <carpeta rel con fichas-*.json> <carpeta ext/img> <medios_wix.json> <carpeta sitio>
# Después de esta corrida, la fuente única es sitio/js/catalogo.js: se mantiene a mano.
use strict; use warnings; use utf8;
use JSON::PP; use File::Copy qw(copy); use File::Path qw(make_path);

my ($REL, $IMG, $MEDIOS, $SITIO) = @ARGV;
die "uso: perl armar_catalogo.pl REL IMG MEDIOS SITIO\n" unless $SITIO;
my $WEB = 'https://headless-rivyyoomevz-mturner303-140a.wix-site-host.com';

sub O { return bless [@_], "OH" }
sub N { my $x = shift; return bless \$x, "NUM" }                    # número (el resto se escribe como texto)                      # objeto con las claves en el orden dado
sub slurp_json { my $f = shift; open(my $fh, '<:raw', $f) or die "$f: $!"; local $/; return decode_json(<$fh>) }
sub dec { my $s = shift; return '' unless defined $s; $s =~ s/&amp;/&/g; $s =~ s/&nbsp;/ /g; $s =~ s/^\s+|\s+$//g; return $s }
sub T { my $t = shift; return undef unless $t; my $es = dec(ref $t ? $t->{es} : $t); my $en = dec(ref $t ? ($t->{en} // '') : ''); return undef if $es eq '';
        return O(es => $es, en => ($en ne '' ? $en : $es)) }
sub slug { my $s = lc shift; $s =~ tr/áéíóúüñ/aeiouun/; $s =~ s/[^a-z0-9]+/-/g; $s =~ s/^-|-$//g; return $s }

my %copiadas;
sub img {            # copia ext/img/<hash> a sitio/img/<destino> y devuelve la ruta relativa al sitio
  my ($src, $dest) = @_; return undef unless $src;
  (my $h = $src) =~ s{^IMG/}{};
  if (grep { /\.\.|^[\/\\]|:/ } $h, $dest) { warn "imagen omitida (ruta fuera de las carpetas previstas): $src -> $dest\n"; return undef }
  my ($ext) = $h =~ /\.(\w+)$/;
  my $rel = "img/$dest.$ext"; my $out = "$SITIO/$rel"; (my $dir = $out) =~ s{/[^/]+$}{};
  make_path($dir) unless -d $dir;
  unless ($copiadas{$rel}++) { copy("$IMG/$h", $out) or die "no pude copiar $IMG/$h -> $out: $!"; }
  return $rel;
}

# ───────────── brochures publicados ─────────────
my $medios = slurp_json($MEDIOS);
# Enlaces: https:// de cualquier host o mailto:. Incrustados (video, recorrido): solo YouTube y Kuula.
# Si no cumple, avisa con la ficha y el campo y devuelve undef (la URL no va al catálogo).
sub url_ok { my ($u, $donde, $incrustada) = @_; return undef unless defined $u;
  return $u if $incrustada ? $u =~ m{^https://(?:(?:www\.)?youtube\.com|youtu\.be|www\.youtube-nocookie\.com|kuula\.co)(?:[/?#]|$)}i
                           : $u =~ m{^(?:https://[^/\s\\]|mailto:)}i;
  warn "URL omitida en $donde: $u\n"; return undef }
sub brochure_url { my ($href, $donde) = @_; $donde //= $href; my $es = url_ok($medios->{$href}, $donde); (my $en_k = $href) =~ s/\.pdf$/-en.pdf/; my $en = url_ok($medios->{$en_k}, $donde);
  return undef unless $es; return O(es => $es, en => ($en // $es)) }

# ───────────── atributos de búsqueda y modalidades (por id de sección de la web) ─────────────
my $C = 'confirmada'; my $A = 'abierta';
my %ATR = (
 'p-pivm' => { id => 'pivm', alias => ['pivm', 'parque industrial vaca muerta', 'parque industrial de vaca muerta', 'parque vaca muerta'],
   sector => 'oilgas', activos => ['parque-industrial', 'lote'], regiones => ['anelo'], puntos => [[-38.3488, -68.7590589, 'Parque Industrial Vaca Muerta']],
   temas => [['superficie'], ['lotes', 'escala']], disponibilidad => 'a-consultar',
   modalidades => O(
     comprar  => O(respaldo => $C, fuente => 'Ficha web: «103 lotes industriales escriturables». Brochure, p. 3: «103 lotes escriturables y con posesión inmediata».'),
     radicar  => O(respaldo => $C, fuente => 'Ficha web: las primeras empresas ya recibieron la posesión de sus lotes para instalarse y operar. Brochure, p. 3.'),
     invertir => O(respaldo => $A, fuente => 'Brochure, p. 7: «¿Por qué invertir en el parque?». No publica un esquema de inversión ni retornos.', aviso => O(es => 'Esquema de inversión a confirmar', en => 'Investment scheme to be confirmed')),
   ), publico => { 'brochures/parque-industrial-vaca-muerta.pdf' => [] } },
 'p-scpivm' => { id => 'pivm-service-center', alias => ['pivm service center', 'service center', 'service center pivm', 'centro de servicios'],
   sector => 'oilgas', activos => ['local', 'estacion-de-servicio'], regiones => ['anelo'], puntos => [[-38.3512, -68.7625, 'PIVM Service Center']],
   temas => [['superficie'], ['superficie', 'locales'], ['ubicacion']], disponibilidad => 'a-consultar',
   modalidades => O(
     radicar  => O(respaldo => $A, fuente => 'Brochure, p. 6: «Instalarse en el área comercial del Service Center». No indica si el local se alquila o se compra.', aviso => O(es => 'Modalidad a confirmar', en => 'Terms to be confirmed')),
     alquilar => O(respaldo => $A, fuente => 'Brochure, p. 6 y 8: locales del área comercial. No indica si el local se alquila o se compra.', aviso => O(es => 'Modalidad a confirmar', en => 'Terms to be confirmed')),
     comprar  => O(respaldo => $A, fuente => 'Brochure, p. 6 y 8: locales del área comercial. No indica si el local se alquila o se compra.', aviso => O(es => 'Modalidad a confirmar', en => 'Terms to be confirmed')),
   ) },
 'p-pim' => { id => 'parque-industrial-minero', alias => ['pim', 'parque industrial minero', 'parque minero'],
   sector => 'mineria', activos => ['parque-industrial'], regiones => ['san-juan'], puntos => [[-31.57483, -68.428858, 'Parque Industrial Minero']],
   temas => [['superficie'], ['etapa'], ['ubicacion'], ['superficie', 'nave']], disponibilidad => 'a-consultar',
   modalidades => O(
     radicar  => O(respaldo => $A, fuente => 'Ficha web y brochure, p. 3: consolida a los proveedores de la minería en un mismo predio. No indica la modalidad (lote, nave o proyecto a medida).', aviso => O(es => 'Modalidad a confirmar', en => 'Terms to be confirmed')),
     invertir => O(respaldo => $A, fuente => 'Ficha web: estado publicado «Oportunidad». No publica un esquema de inversión.', aviso => O(es => 'Esquema de inversión a confirmar', en => 'Investment scheme to be confirmed')),
   ) },
 'p-alamos' => { id => 'alamos-de-anelo', alias => ['alamos de anelo', 'alamos', 'barrio alamos'],
   sector => 'oilgas', activos => ['alojamiento', 'vivienda'], regiones => ['anelo'], puntos => [[-38.3529394, -68.8171664, 'Álamos de Añelo']],
   temas => [['viviendas', 'escala'], ['eficiencia', 'servicios'], ['renta']], disponibilidad => 'a-consultar',
   modalidades => O(
     invertir => O(respaldo => $C, fuente => 'Brochure inversores, p. 13: pool de rentas («Adquirí tu unidad», «ZLT gestiona y administra tu renta»). Ficha web: «~14% Renta anual USD».'),
     alojar   => O(respaldo => $C, fuente => 'Ficha web: viviendas llave en mano para los colaboradores de las compañías que operan en Vaca Muerta. Brochure alquileres, p. 4.'),
   ), publico => { 'brochures/alamos-de-anelo.pdf' => ['invertir'], 'brochures/alamos-de-anelo-alquileres.pdf' => ['alojar', 'alquilar'] } },
 'p-club' => { id => 'alamos-club', alias => ['alamos club', 'club alamos', 'club'],
   sector => 'oilgas', activos => ['club'], regiones => ['anelo'], puntos => [[-38.354, -68.8155, 'Álamos Club']],
   temas => [['superficie', 'servicios']], modalidades => O(),
   relaciones => O(complementa => ['alamos-de-anelo'], objetivos => ['alojar', 'invertir'],
     razon => O(es => 'Complementa a Álamos de Añelo: club deportivo y recreativo lindero al barrio', en => 'Complements Álamos de Añelo: sports and leisure club next to the neighbourhood')) },
 'p-anelo' => { id => 'anelo-plaza-shopping', alias => ['anelo plaza shopping', 'anelo plaza', 'plaza shopping', 'shopping de anelo', 'shopping anelo'],
   sector => 'retail', activos => ['local', 'shopping'], regiones => ['anelo'], puntos => [[-38.355245, -68.789827, 'Añelo Plaza Shopping']],
   temas => [], disponibilidad => 'a-consultar',
   modalidades => O(
     alquilar => O(respaldo => $C, fuente => 'Brochure, p. 14: «Los locales se pueden alquilar o comprar, según la modalidad que mejor se adapte a cada empresa».'),
     comprar  => O(respaldo => $C, fuente => 'Brochure, p. 14: «Locales escriturables: cada unidad se inscribe a nombre del comprador».'),
     radicar  => O(respaldo => $C, fuente => 'Brochure, p. 4 y 6: propuesta para marcas y empresas de servicios.'),
   ) },
 'p-nodo' => { id => 'nodo', alias => ['nodo', 'nodo cordoba', 'parque logistico nodo', 'parque nodo'],
   sector => 'logistica', activos => ['parque-logistico', 'nave', 'oficina'], regiones => ['cordoba'], puntos => [[-31.3856875, -64.0703125, 'Nodo']],
   temas => [['superficie'], ['naves', 'escala'], ['ubicacion']], disponibilidad => 'a-consultar',
   modalidades => O(
     radicar  => O(respaldo => $C, fuente => 'Brochure, p. 11: «Armamos tu proyecto a medida dentro del parque» (proyectos llave en mano).'),
     alquilar => O(respaldo => $A, fuente => 'Brochure, p. 11-12: naves a medida dentro del parque. No indica si la modalidad es alquiler o compra.', aviso => O(es => 'Modalidad a confirmar', en => 'Terms to be confirmed')),
     comprar  => O(respaldo => $A, fuente => 'Brochure, p. 11-12: naves a medida dentro del parque. No indica si la modalidad es alquiler o compra.', aviso => O(es => 'Modalidad a confirmar', en => 'Terms to be confirmed')),
   ) },
 'p-nodoflex' => { id => 'nodo-flex', alias => ['nodo flex', 'nodoflex', 'flex'],
   sector => 'logistica', activos => ['nave', 'modulo'], regiones => ['cordoba'], puntos => [[-31.3866, -64.069, 'Nodo Flex']],
   temas => [['superficie'], ['altura'], ['ancho', 'maniobra'], ['modulos']], disponibilidad => 'a-consultar',
   modalidades => O(
     alquilar => O(respaldo => $C, fuente => 'Brochure empresas, p. 8: «Los contratos corporativos de locación son gestionados en forma integral por ZLT». No publica valores ni disponibilidad de módulos.'),
     radicar  => O(respaldo => $C, fuente => 'Brochure empresas, p. 8-9: nave divisible para que varios operadores logísticos operen al mismo tiempo.'),
     invertir => O(respaldo => $C, fuente => 'Brochure inversores, p. 8-9: pool de renta administrado por ZLT.'),
   ), publico => { 'brochures/nodo-flex-empresas.pdf' => ['alquilar', 'radicar'], 'brochures/nodo-flex-inversores.pdf' => ['invertir'] },
   datos_extra => [
     O(valor => O(es => '≥ 3.600 m²', en => '≥ 3,600 m²'), etiqueta => O(es => 'Modulación', en => 'Module size'), temas => ['modulos'], objetivos => ['alquilar', 'radicar'], fuente => 'Brochure empresas, p. 11'),
     O(valor => O(es => '59,16 m', en => '59.16 m'), etiqueta => O(es => 'Largo libre', en => 'Clear length'), temas => ['maniobra'], objetivos => ['alquilar', 'radicar'], fuente => 'Brochure empresas, p. 11'),
     O(valor => O(es => '5 ton/m²', en => '5 t/m²'), etiqueta => O(es => 'Resistencia de piso', en => 'Floor load capacity'), temas => ['piso'], objetivos => ['alquilar', 'radicar'], fuente => 'Brochure empresas, p. 11'),
   ] },
 'p-cross' => { id => 'zlt-partners', alias => ['zlt partners', 'partners'],
   sector => 'logistica', activos => ['nave', 'cross-docking'], regiones => ['san-juan', 'mendoza', 'gualeguaychu'],
   puntos => [[-31.5375, -68.5364, 'ZLT Partners · San Juan'], [-33.01103, -68.852324, 'ZLT Partners · Mendoza'], [-32.986439, -58.597373, 'ZLT Partners · Gualeguaychú']],
   temas => [['sede'], ['sede'], ['sede']], modalidades => O(),
   relaciones => O(antecedente => O(activos => ['nave', 'cross-docking', 'modulo', 'parque-logistico'], objetivos => ['alquilar', 'radicar', 'comprar', '']),
     razon => O(es => 'Antecedente: naves desarrolladas para un cliente. No es una oferta de alquiler', en => 'Track record: warehouses developed for a client. Not a rental offer')) },
 'p-plazasusa' => { id => 'plazas-usa', alias => ['plazas usa', 'plazas florida', 'plazas orlando'],
   sector => 'retail', activos => ['plaza-comercial', 'local'], regiones => ['orlando'], puntos => [[28.54, -81.38, 'Plazas USA · Orlando']],
   temas => [], disponibilidad => 'a-consultar',
   modalidades => O(
     invertir => O(respaldo => $C, fuente => 'Ficha web: «Inversión inmobiliaria con renta en dólares en el mercado estadounidense». Estado publicado: «Oportunidad».'),
   ) },
 'p-lumina' => { id => 'lumina-funes', alias => ['lumina funes', 'lumina'],
   sector => 'resid', activos => ['casa'], regiones => ['funes'], puntos => [[-32.9315995, -60.8322629, 'Lumina Funes']],
   temas => [['viviendas'], ['superficie'], ['lote']], disponibilidad => 'a-consultar',
   modalidades => O(
     comprar => O(respaldo => $A, fuente => 'Brochure (carpeta de ventas): casas de dos plantas para familias. No publica condiciones de venta ni unidades disponibles.', aviso => O(es => 'Condiciones de venta a confirmar', en => 'Sale terms to be confirmed')),
   ) },
 'p-girasoles' => { id => 'condo-funes', alias => ['condo funes', 'condo', 'girasoles'],
   sector => 'resid', activos => ['casa'], regiones => ['funes'], puntos => [[-32.9123722, -60.8023272, 'Condo Funes']],
   temas => [], disponibilidad => 'a-consultar',
   modalidades => O(
     comprar => O(respaldo => $A, fuente => 'Brochure (carpeta de ventas): viviendas en condominio. Estado publicado «Terminado»: no publica unidades disponibles.', aviso => O(es => 'Condiciones de venta a confirmar', en => 'Sale terms to be confirmed')),
   ) },
 'p-onix' => { id => 'onix', alias => ['onix', 'edificio onix'],
   sector => 'resid', activos => ['departamento'], regiones => ['rosario'], puntos => [[-32.95, -60.64, 'Onix']],
   temas => [], disponibilidad => 'a-consultar', modalidades => O() },
 'p-zlthome' => { id => 'zlt-home', alias => ['zlt home', 'french', 'don mateo', 'la barra'],
   sector => 'resid', activos => ['casa'], regiones => ['rosario', 'funes', 'punta-del-este'], puntos => [[-34.92, -54.86, 'ZLT Home · La Barra']],
   temas => [], modalidades => O(),
   relaciones => O(antecedente => O(activos => ['casa', 'departamento'], objetivos => ['comprar', '']),
     razon => O(es => 'Antecedente: viviendas propias de ZLT, construidas y en renta. No están a la venta', en => 'Track record: ZLT-owned homes, built and rented. Not for sale')) },
);
my @ORDEN = qw(p-pivm p-scpivm p-pim p-alamos p-club p-anelo p-nodo p-nodoflex p-cross p-plazasusa p-lumina p-girasoles p-onix p-zlthome);

# ───────────── fichas relevadas ─────────────
my %F;
for my $f (glob("$REL/fichas-*.json")) { my $d = slurp_json($f); $F{ $_->{id} } = $_ for @{ $d->{projects} } }
for (@ORDEN) { die "falta la ficha $_\n" unless $F{$_} }

my %acomp;   # logos de quienes acompañan, compartidos entre proyectos
sub tipo_foto { my $alt = shift // ''; return 'masterplan' if $alt =~ /etapas/i; return 'mapa' if $alt =~ /ubicaci/i; return undef }
sub galeria { my ($list, $pref) = @_; my $n = 0; my @g;
  for my $g (@{ $list || [] }) { $n++; my $alt = dec($g->{alt}); my $t = tipo_foto($alt);
    push @g, O(src => img($g->{src}, sprintf('%s-%02d', $pref, $n)), alt => $alt, ($t ? (tipo => $t) : ())) }
  return \@g }
sub yt_url { my $id = shift; return "https://www.youtube.com/watch?v=$id" }

my @proyectos;
for my $sid (@ORDEN) {
  my ($p, $a) = ($F{$sid}, $ATR{$sid}); my $id = $a->{id}; my $dir = "proyectos/$id";
  my ($lw, $lh) = (($p->{logoBoxStyle} // '') =~ /--lw:(\d+);--lh:(\d+)/);
  (my $clase = $p->{statusClass} // '') =~ s/^tag-//;

  my @datos; my $i = 0;
  for my $f (@{ $p->{facts} || [] }) {
    push @datos, O(valor => T($f->{num}), etiqueta => T($f->{label}), temas => ($a->{temas}[$i] // []), fuente => 'Ficha web'); $i++ }
  push @datos, @{ $a->{datos_extra} || [] };

  my @etapas = map { my $s = $_; O(titulo => T($s->{label}), items => [ map { T($_->{text}) } @{ $s->{chips} || [] } ]) } @{ $p->{stages} || [] };

  my @videos; my %vv;
  for my $v (@{ $p->{videos} || [] }) { next unless $v->{ytId}; next if $vv{ $v->{ytId} }++;
    unless ($v->{ytId} =~ /^[A-Za-z0-9_-]{11}$/) { warn "video omitido en $sid, videos[].ytId: $v->{ytId}\n"; next }
    push @videos, O(id => $v->{ytId}, url => ($v->{href} ? url_ok($v->{href}, "$sid, videos[].href", 1) : yt_url($v->{ytId})), titulo => T($v->{caption}),
      ($v->{poster} ? (poster => img($v->{poster}, "$dir/video-$v->{ytId}")) : ())) }

  my @mats;
  for my $c (@{ $p->{ctas} || [] }) {
    my $k = $c->{kind} // 'otro'; my $href = $c->{href};
    if ($k eq 'brochure') { my $u = brochure_url($href, "$sid, ctas[].href (brochure $href)");
      unless ($u) { die "sin URL publicada para $href\n" unless defined $medios->{$href}; next }
      (my $arch = $href) =~ s{^brochures/}{};
      push @mats, O(tipo => 'brochure', etiqueta => T($c->{label}), url => $u, archivo => $arch, publico => ($a->{publico}{$href} // [])) }
    elsif (defined $href && !url_ok($href, "$sid, ctas[].href ($k)")) { next }
    elsif ($k eq 'video') { push @mats, O(tipo => 'video', etiqueta => T($c->{label}), url => $href) }
    elsif ($k eq 'web')   { push @mats, O(tipo => 'web', etiqueta => T($c->{label}), url => $href) }
    else { push @mats, O(tipo => 'enlace', etiqueta => T($c->{label}), url => $href) }
  }

  my @acc;
  for my $l (@{ $p->{accompany} || [] }) { my $n = dec($l->{alt}); my $s = slug($n);
    $acomp{$s} //= img($l->{src}, "acompanan/$s"); push @acc, O(nombre => $n, logo => $acomp{$s}) }

  my ($inq) = grep { ($_->{kind} // '') eq 'tenants' } @{ $p->{extraBlocks} || [] };
  my $inquilinos;
  if ($inq) { my $n = 0; $inquilinos = O(titulo => T($inq->{texts}[0]), logos => [ map { $n++; img($_->{src}, sprintf('inquilinos/%s-%02d', $id, $n)) } @{ $inq->{images} || [] } ]) }

  # sedes / sub-desarrollos
  my @sedes; my $gal_principal = $p->{gallery};
  if ($sid eq 'p-cross') {
    my %st = map { dec($_->{num}{es}) => T($_->{label}) } @{ $p->{facts} };
    my ($men) = @{ $p->{subprojects} || [] };
    my %vid = map { $_->{ytId} => $_ } @{ $p->{videos} };
    @sedes = (
      O(id => 'gualeguaychu', nombre => 'Gualeguaychú', estado => $st{'Gualeguaychú'}, region => 'gualeguaychu', video => '2gKbnnodufI', galeria => galeria($p->{gallery}, "$dir/gualeguaychu")),
      O(id => 'mendoza', nombre => 'Mendoza', estado => $st{'Mendoza'}, region => 'mendoza', video => 'YtsPilvVoiE', galeria => galeria($men->{gallery}, "$dir/mendoza")),
      O(id => 'san-juan', nombre => 'San Juan', estado => $st{'San Juan'}, region => 'san-juan', galeria => []),
    );
    $gal_principal = [ @{ $p->{gallery} }[0 .. 3], @{ $men->{gallery} }[0 .. 3] ];     # portada del proyecto: primeras fotos de cada sede
    # el video de Mendoza no trae portada propia en la web: usa la primera foto de su galería
    for my $v (@videos) { if ($v->[1] eq 'YtsPilvVoiE') { push @$v, (poster => img($men->{gallery}[0]{src}, "$dir/video-YtsPilvVoiE")) } }
  }
  if ($sid eq 'p-zlthome') {
    for my $s (@{ $p->{subprojects} || [] }) { my $n = dec($s->{name}{es}); my $sl = slug($n);
      my %reg = ('french' => 'rosario', 'don-mateo-i' => 'funes', 'don-mateo-ii' => 'funes', 'la-barra' => 'punta-del-este');
      push @sedes, O(id => $sl, nombre => $n, ubicacion => dec(ref $s->{place} ? $s->{place}{es} : $s->{place}), region => $reg{$sl}, galeria => galeria($s->{gallery}, "$dir/$sl")) }
    $gal_principal = [ map { $_->{gallery}[0] } @{ $p->{subprojects} } ];
  }
  my $gal = [];
  $gal = galeria($p->{gallery}, "$dir/galeria") unless $sid eq 'p-cross' || $sid eq 'p-zlthome';
  if ($sid eq 'p-cross' || $sid eq 'p-zlthome') {           # galería de portada: referencia a fotos ya copiadas en las sedes
    my @g; for my $s (@sedes) { my %h = @$s; my $n = 0; for my $ph (@{ $h{galeria} }) { last if $n++ >= ($sid eq 'p-cross' ? 4 : 2); push @g, $ph } }
    $gal = \@g;
  }

  my $tour = ($p->{tour} && $p->{tour}{id}) ? O(id => $p->{tour}{id}, url => url_ok("https://kuula.co/share/collection/$p->{tour}{id}?logo=1&info=1&fs=1&vr=0", "$sid, tour.id", 1),
      titulo => T($p->{tour}{label}), poster => img($p->{tour}{poster}, "$dir/recorrido")) : undef;

  push @proyectos, O(
    id => $id, ancla => $sid, nombre => dec($p->{name}), alias => $a->{alias},
    sector => $a->{sector}, sectorEtiqueta => T($p->{sector}),
    activos => $a->{activos}, regiones => $a->{regiones},
    ubicacion => T($p->{place}),
    puntos => [ map { O(lat => N($_->[0]), lng => N($_->[1]), nombre => $_->[2]) } @{ $a->{puntos} } ],
    estado => O(es => dec($p->{status}{es}), en => dec($p->{status}{en}), clase => $clase),
    modalidades => $a->{modalidades}, ($a->{disponibilidad} ? (disponibilidad => $a->{disponibilidad}) : ()),
    ($a->{relaciones} ? (relaciones => $a->{relaciones}) : ()),
    ($p->{logo} ? (logo => img($p->{logo}, "$dir/logo"), logoCaja => [ N($lw + 0), N($lh + 0) ]) : ()),
    descripcion => [ map { T($_) } @{ $p->{prose} || [] } ],
    datos => \@datos, etapas => \@etapas, videos => \@videos, galeria => $gal,
    ($tour ? (recorrido => $tour) : ()),
    materiales => \@mats, acompanan => \@acc,
    ($inquilinos ? (inquilinos => $inquilinos) : ()),
    (@sedes ? (sedes => \@sedes) : ()),
    origen => "$WEB/portfolio#$sid",
  );
}

# ───────────── institucional (textos textuales de la home) ─────────────
my $logo = img('IMG/26ef779941.webp', 'marca/zlt');
my $inst = O(
  marca => O(logo => $logo, lema => 'Negocios Rentables', copy => '© 2026 ZLT · Negocios Rentables'),
  portada => O(
    antetitulo => O(es => 'Desarrollo & gestión de inversiones', en => 'Investment development & management'),
    titulo => [ O(es => 'Inversiones y desarrollo en', en => 'Investment and development in'), O(es => 'infraestructura estratégica', en => 'strategic infrastructure') ],
    pilares => [ O(es => 'Inversiones en la economía real', en => 'Investments in the real economy'), O(es => 'Desarrollos de proyectos rentables', en => 'Profitable project developments'), O(es => 'Gestión y control de tu inversión', en => 'Management and control of your investment') ],
    poster => img('IMG/107d268beb.webp', 'institucional/portada'), video => 'UaCc6y0a1Dg',
    materiales => [
      O(tipo => 'brochure', etiqueta => O(es => 'Descargar brochure', en => 'Download brochure'), url => brochure_url('brochures/zlt-corporativo.pdf'), archivo => 'zlt-corporativo.pdf', publico => []),
      O(tipo => 'video', etiqueta => O(es => 'Video oficial', en => 'Official video'), url => 'https://www.youtube.com/watch?v=KwHP60YPEhk'),
    ]),
  nosotros => O(
    antetitulo => O(es => 'Nosotros', en => 'About us'),
    titulo => O(es => 'El nexo entre los inversores y la economía real.', en => 'The link between investors and the real economy.'),
    parrafos => [
      O(es => 'Somos una empresa especializada en el desarrollo y gestión de oportunidades de inversión en la economía real, en Argentina y el exterior.', en => 'We are a company specialized in developing and managing investment opportunities in the real economy, in Argentina and abroad.'),
      O(es => 'Operamos en sectores estratégicos vinculados al crecimiento productivo —oil & gas, minería, logística, retail y desarrollos residenciales— consolidando proyectos con visión de largo plazo y generación sostenida de valor.', en => 'We operate in strategic sectors tied to productive growth —oil & gas, mining, logistics, retail and residential developments— consolidating projects with a long-term vision and sustained value creation.'),
      O(es => 'Nuestro portfolio integra activos en polos de expansión como Vaca Muerta y en provincias con fuerte dinamismo urbano y empresarial.', en => 'Our portfolio integrates assets in expansion hubs such as Vaca Muerta and in provinces with strong urban and business momentum.'),
      O(es => 'Creamos alianzas estratégicas y modelos de negocio sólidos, donde la rentabilidad es consecuencia de la planificación y la ejecución eficiente.', en => 'We create strategic alliances and solid business models, where profitability is the result of planning and efficient execution.'),
    ]),
  equipo => O(
    antetitulo => O(es => 'Nuestro equipo', en => 'Our team'),
    metricas => [
      O(valor => '+30', etiqueta => O(es => 'Empleados', en => 'Employees')), O(valor => '10', etiqueta => O(es => 'Áreas especializadas', en => 'Specialized areas')),
      O(valor => '3', etiqueta => O(es => 'Países · AR · UY · USA', en => 'Countries · AR · UY · USA')), O(valor => '17', etiqueta => O(es => 'Proyectos desarrollados', en => 'Projects developed')),
    ]),
  directorio => O(
    antetitulo => O(es => 'Directorio', en => 'Board'), titulo => O(es => 'Quienes lideran ZLT.', en => 'The people leading ZLT.'),
    personas => [
      O(nombre => 'Gino Zavanella', foto => img('IMG/45b01a6a35.webp', 'institucional/gino-zavanella'), linkedin => 'https://www.linkedin.com/in/gino-zavanella-7a24288a/'),
      O(nombre => 'Manuel Turner', foto => img('IMG/03fcb6b4fb.webp', 'institucional/manuel-turner'), linkedin => 'https://www.linkedin.com/in/manuel-turner/'),
      O(nombre => 'Luis Laorden', foto => img('IMG/049dfd51ab.webp', 'institucional/luis-laorden'), linkedin => 'https://www.linkedin.com/in/luis-laorden-768428153/'),
    ]),
  sectores => O(
    antetitulo => O(es => 'Portfolio', en => 'Portfolio'), titulo => O(es => 'Sectores estratégicos.', en => 'Strategic sectors.'),
    lista => [
      O(id => 'oilgas', nombre => O(es => 'Oil & Gas', en => 'Oil & Gas'), corto => O(es => 'Oil & Gas', en => 'Oil & Gas'), descripcion => O(es => 'Infraestructura y vivienda corporativa en el corazón de Vaca Muerta.', en => 'Infrastructure and corporate housing at the heart of Vaca Muerta.')),
      O(id => 'mineria', nombre => O(es => 'Minería', en => 'Mining'), corto => O(es => 'Minería', en => 'Mining'), descripcion => O(es => 'Infraestructura logística para el desarrollo minero argentino.', en => "Logistics infrastructure for Argentina's mining development.")),
      O(id => 'logistica', nombre => O(es => 'Logística', en => 'Logistics'), corto => O(es => 'Logística', en => 'Logistics'), descripcion => O(es => 'Parques logísticos, naves AAA y cross docking de estándar internacional.', en => 'Logistics parks, AAA warehouses and cross docking of international standard.')),
      O(id => 'retail', nombre => O(es => 'Retail', en => 'Retail'), corto => O(es => 'Retail', en => 'Retail'), descripcion => O(es => 'Centros comerciales que crean nueva demanda.', en => 'Shopping centers that create new demand.')),
      O(id => 'resid', nombre => O(es => 'Residenciales · ZLT Home', en => 'Residential · ZLT Home'), corto => O(es => 'Residenciales', en => 'Residential'), descripcion => O(es => 'Desarrollos residenciales de diseño y alta rentabilidad.', en => 'Residential developments with design and high returns.')),
    ]),
  presencia => O(
    antetitulo => O(es => 'Presencia', en => 'Presence'), titulo => O(es => 'Expansión territorial de ZLT.', en => "ZLT's territorial expansion."),
    texto => O(es => 'Proyectos en Argentina, Uruguay y Estados Unidos.', en => 'Projects across Argentina, Uruguay and the United States.')),
  creditos => O(desarrolla => O(es => 'Desarrolla', en => 'Developed by'), acompanan => O(es => 'Acompañan', en => 'Partners')),
  contacto => O(
    antetitulo => O(es => 'Contacto', en => 'Contact'), titulo => O(es => 'Hablemos de tu próxima inversión.', en => "Let's talk about your next investment."),
    medios => [
      O(tipo => 'whatsapp', texto => '+54 9 341 316 5100', detalle => 'WhatsApp', url => 'https://wa.me/+5493413165100'),
      O(tipo => 'email', texto => 'contacto@somoszlt.com', detalle => 'Email', url => 'mailto:contacto@somoszlt.com'),
      O(tipo => 'direccion', texto => 'Junín 191, piso 10 · Alto Buró', detalle => 'Rosario, Santa Fe', url => 'https://maps.app.goo.gl/3AuuZPgQaYErafuSA'),
    ],
    redes => [
      O(nombre => 'Sitio web', url => 'https://somoszlt.com/'), O(nombre => 'LinkedIn', url => 'https://www.linkedin.com/company/somoszlt'),
      O(nombre => 'Instagram', url => 'https://www.instagram.com/somos.zlt/'), O(nombre => 'YouTube', url => 'https://www.youtube.com/@somoszlt'),
    ]),
  legal => O(es => 'La información, imágenes, planos y equipamiento presentados son ilustrativos y no constituyen oferta contractual. Las especificaciones pueden modificarse sin previo aviso.',
             en => 'The information, images, plans and equipment shown are illustrative and do not constitute a contractual offer. Specifications may change without notice.'),
);

# ───────────── salida ─────────────
sub qs { my $s = shift; $s =~ s/\\/\\\\/g; $s =~ s/"/\\"/g; $s =~ s/\n/\\n/g; $s =~ s/\r/\\r/g; $s =~ s/\t/\\t/g;
  $s =~ s/([\x00-\x1f\x{2028}\x{2029}])/sprintf('\\u%04x', ord $1)/ge; $s =~ s{</}{<\\/}g; return "\"$s\"" }
sub simple { my $v = shift; return !ref($v) || ref($v) eq "NUM" || (ref $v eq 'ARRAY' && !grep { ref($_) && ref($_) ne 'NUM' } @$v) }
sub js { my ($v, $ind) = @_; my $pad = '  ' x $ind; my $pad1 = '  ' x ($ind + 1);
  return 'null' unless defined $v;
  if (ref $v eq 'OH') { my @a = @$v; my @out; my $plano = 1;
    while (@a) { my ($k, $x) = splice(@a, 0, 2); next unless defined $x; $plano = 0 unless simple($x) && !(ref $x eq 'ARRAY' && @$x > 6);
      push @out, [ $k, $x ] }
    return '{}' unless @out;
    my $kq = sub { my $k = shift; $k =~ /^[A-Za-z_]\w*$/ ? $k : qs($k) };
    if ($plano) { my $one = '{ ' . join(', ', map { $kq->($_->[0]) . ': ' . js($_->[1], 0) } @out) . ' }'; return $one if length($one) < 150 }
    return "{\n" . join(",\n", map { $pad1 . $kq->($_->[0]) . ': ' . js($_->[1], $ind + 1) } @out) . "\n$pad}" }
  if (ref $v eq 'ARRAY') { return '[]' unless @$v;
    if (!grep { ref($_) && ref($_) ne "NUM" } @$v) { my $one = '[' . join(', ', map { js($_, 0) } @$v) . ']'; return $one if length($one) < 150 }
    return "[\n" . join(",\n", map { $pad1 . js($_, $ind + 1) } @$v) . "\n$pad]" }
  if (ref $v eq 'HASH') { return js(O(map { $_ => $v->{$_} } sort keys %$v), $ind) }
  return $$v if ref $v eq 'NUM';
  return qs($v);
}

my $cat = O(
  version => '2026-11-16',
  origen => O(web => $WEB, repo => 'REPO WEB ZLT V2/Home/html/ZLT-WEB-V2-home.html', nota => 'Textos, datos, botones y recursos tomados de la web publicada. Las modalidades citan la fuente que las respalda.'),
  proyectos => \@proyectos,
  institucional => $inst,
);
my $cab = <<'CAB';
/* ZLT · Presentaciones — CATÁLOGO (fuente única de datos)
   ────────────────────────────────────────────────────────────────────────────
   Cada ficha registra: nombre, alias, sector, tipo de activo, ubicación, región,
   modalidades respaldadas por la fuente, estado publicado, características (datos),
   recursos (galería, videos, recorrido, materiales) y enlace de origen.

   Cómo sumar o cambiar una ficha (no hace falta tocar el buscador):
     · alias:        cómo la nombran en una reunión, en minúsculas y sin tildes.
     · sector:       oilgas | mineria | logistica | retail | resid   (js/reglas.js → sectores)
     · activos:      tipos de activo                                  (js/reglas.js → activos)
     · regiones:     la región más específica de cada sede            (js/reglas.js → regiones)
     · modalidades:  SOLO las que respalda una fuente. respaldo "confirmada" = la fuente dice la
                     modalidad; "abierta" = la fuente se dirige a ese público pero no fija condiciones
                     (la ficha muestra el aviso). Sin modalidad, el proyecto no se propone para ese objetivo.
     · disponibilidad: "a-consultar" cuando la fuente no la publica.
     · datos[].temas: sirven para ordenar los datos según el objetivo (js/reglas.js → prioridades).
     · materiales[].publico: a qué objetivo le habla ese material (se muestra primero).
     · relaciones:   complementa (acompaña a otra ficha) o antecedente (obra hecha para un cliente).
   No se cargan precios, rendimientos ni disponibilidad que no estén en la fuente citada.
   Este archivo se generó una vez con trabajo/herramientas/armar_catalogo.pl; desde ahí se mantiene a mano. */
CAB
make_path("$SITIO/js");
open(my $o, '>:utf8', "$SITIO/js/catalogo.js") or die $!;
print $o $cab, 'window.ZLT_CATALOGO = ', js($cat, 0), ";\n"; close $o;
binmode(STDOUT, ':utf8');
print "catalogo.js escrito: ", scalar(@proyectos), " proyectos, ", scalar(keys %copiadas), " imágenes copiadas\n";
