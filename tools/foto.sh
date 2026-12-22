#!/bin/sh
# Připraví fotku pro web ve dvou velikostech (formát WebP).
# Použití:  tools/foto.sh  cesta/k/fotce.jpg  img/fotogalerie/57
# Vytvoří:  img/fotogalerie/57.webp    – velká (max 1600 px), otevře se po kliknutí
#           img/fotogalerie/57-m.webp  – náhled (max 800 px), zobrazený na stránce
# Volitelně třetí parametr "pozadi": jen jedna velká verze (max 1920 px) pro pozadí sekce.
# Potřebuje: macOS (sips) a cwebp  (instalace: brew install webp)
set -e
src="$1"; dst="$2"; kind="$3"
[ -n "$src" ] && [ -n "$dst" ] || { echo "Použití: tools/foto.sh fotka.jpg img/slozka/nazev [pozadi]"; exit 1; }
mkdir -p "$(dirname "$dst")"
w=$(sips -g pixelWidth "$src" | awk '/pixelWidth/{print $2}')
h=$(sips -g pixelHeight "$src" | awk '/pixelHeight/{print $2}')
make() { # $1 max size, $2 quality, $3 output
  if [ "$w" -ge "$h" ]; then [ "$w" -gt "$1" ] && r="-resize $1 0" || r=""
  else [ "$h" -gt "$1" ] && r="-resize 0 $1" || r=""; fi
  cwebp -quiet -q "$2" -metadata none $r "$src" -o "$3"
}
if [ "$kind" = "pozadi" ]; then
  make 1920 72 "$dst.webp"
else
  make 1600 80 "$dst.webp"
  make 800 76 "$dst-m.webp"
fi
echo "hotovo: $dst"
