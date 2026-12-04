#!/usr/bin/perl
# verificar_textos.pl — comprueba que cada texto es/en del catálogo figure tal cual en el HTML de la web.
# Uso: perl verificar_textos.pl <sitio/js/catalogo.js> <HTML de la home (con o sin imágenes embebidas)>
# No se controlan los textos propios de la herramienta: avisos, razones y fuentes de las modalidades,
# ni los datos tomados de brochures (llevan su propia cita de página).
use strict; use warnings; use utf8; binmode(STDOUT, ':utf8');
my ($cat, $html) = @ARGV;
sub leer { open(my $f, '<:utf8', $_[0]) or die "$_[0]: $!"; local $/; return <$f> }
my $h = leer($html); $h =~ s/<script\b.*?<\/script>//gs; $h =~ s/<style\b.*?<\/style>//gs; $h =~ s/<[^>]+>//g;
$h =~ s/&amp;/&/g; $h =~ s/&nbsp;/ /g; $h =~ s/&#39;/'/g; $h =~ s/&quot;/"/g; $h =~ s/\s+/ /g;
my @lineas = split /\n/, leer($cat);
my ($ok, $mal, %visto) = (0, 0);
my $propio = 0;   # dentro de un bloque con textos propios (aviso, razon, datos de brochure)
for my $i (0 .. $#lineas) {
  my $l = $lineas[$i];
  next if $l =~ /^\s*(aviso|razon|corto):/;
  my $previas = join(' ', @lineas[ ($i > 5 ? $i - 5 : 0) .. $i ]);
  my $siguientes = join(' ', @lineas[ $i .. ($i + 5 < $#lineas ? $i + 5 : $#lineas) ]);
  next if $siguientes =~ /fuente: "Brochure/ && $l =~ /^\s*(valor|etiqueta):/;      # dato respaldado por un brochure
  next if $previas =~ /(aviso|razon): \{\s*$/ ;
  while ($l =~ /\b(es|en): "((?:[^"\\]|\\.)*)"/g) {
    my ($k, $t) = ($1, $2); $t =~ s/\\"/"/g; $t =~ s/\\\\/\\/g;
    next if length($t) < 2 || $visto{"$k:$t"}++ || $t =~ m{^https?:}; next if $t =~ /^(Complement|Antecedente:|Track record:)/;
    (my $n = $t) =~ s/\s+/ /g;
    if (index($h, $n) >= 0) { $ok++ } else { $mal++; print "NO ESTÁ ($k): $t\n" }
  }
}
print "textos verificados: $ok · no encontrados: $mal\n";
