#!/bin/bash
# gates.sh · run the wire layer's greppable bans on a project's css, html, js, jsx, mjs, ts and tsx.
#   usage:  gates.sh <file or folder> [more...]
# prints one line per hit, then PASS or FAIL. exit 1 on any hit.
# it checks only what a grep can see. read the rest by eye: 44px targets, one channel
# per fact, no sentence on a screen, and a state shown by dash and weight, not by fill.

[ $# -eq 0 ] && { echo "usage: gates.sh <file or folder> [more...]"; exit 2; }

# the six hex values the layer owns. a seventh, or any alpha on one, is a third ink.
# colour is parked, 23 oct 2026: these are main's values, from flicks.
ALLOWED='fdfcf8|1c1b18|6b675c|0b0b0d|f4f2ec|7e7a71'
NAMES='red|blue|green|yellow|orange|purple|pink|black|white|gray|grey|teal|cyan|magenta|navy|brown|maroon|olive|lime|aqua|violet|indigo|gold|silver|coral|crimson|tomato|salmon'
fail=0

# the file list is an array, so a path with a space in it stays one path.
files=()
while IFS= read -r -d '' f; do files+=("$f"); done < <(find "$@" -type f \( -name '*.css' -o -name '*.html' \
  -o -name '*.js' -o -name '*.jsx' -o -name '*.mjs' -o -name '*.ts' -o -name '*.tsx' \) \
  -not -path '*/node_modules/*' -not -path '*/.git/*' -not -name '*.min.*' -print0 2>/dev/null)
[ ${#files[@]} -eq 0 ] && { echo "no css, html, js, jsx, mjs, ts or tsx found"; exit 2; }

# report <label> <lines>   lines are "file:line:text"
report() { if [ -n "$2" ]; then echo "$1"; echo "$2" | sed 's/^/  /' | cut -c1-170 | head -40; fail=1; fi; }

# every radius declaration, longhands too, whose value is not zero (a var() or rem counts)
report "radius above zero" "$(grep -H -n -o -i -E 'border[a-z-]*radius *: *[^;}"]*' "${files[@]}" 2>/dev/null \
  | grep -v -E ':[ ]*(0(px|rem|em|%)?[ ]*)+$')"

# a shadow that is not `none`, and canvas shadows
report "shadow" "$( { grep -H -n -o -i -E '(box|text)-shadow *: *[^;}"]*' "${files[@]}" 2>/dev/null | grep -v -i -E ':[ ]*none$';
                     grep -H -n -i -E 'drop-shadow\(|shadow(Blur|Color|OffsetX|OffsetY) *=' "${files[@]}" 2>/dev/null; } )"

report "gradient"              "$(grep -H -n -i -E 'gradient\(' "${files[@]}" 2>/dev/null)"
report "blur or frosted panel" "$(grep -H -n -i -E 'backdrop-filter|filter: *blur|blur\(' "${files[@]}" 2>/dev/null)"
report "em dash"               "$(grep -H -n -E $'\xe2\x80\x94' "${files[@]}" 2>/dev/null)"

# a hex literal that is not one of the six, with no alpha digits on it
report "colour outside the layer's hex values" "$(grep -H -n -o -i -E '#[0-9a-f]{3,8}\b' "${files[@]}" 2>/dev/null \
  | grep -v -i -E "#($ALLOWED)\$")"

# the same in a data url, where # is written %23 (the dashed box's svg, the favicon)
report "colour outside the layer's hex values, url-encoded" "$(grep -H -n -o -i -E '%23[0-9a-f]{3,8}' "${files[@]}" 2>/dev/null \
  | grep -v -i -E "%23($ALLOWED)\$")"

# alpha on anything: a css opacity (fill, stroke, stop and flood too) under 1, or a canvas globalAlpha set to anything but 1.
# a state is never a fainter ink (WL-04).
report "alpha" "$( { grep -H -n -o -i -E '(^|[^a-z-])((fill|stroke|stop|flood)-)?opacity *: *(0?\.[0-9]+|[0-9]{1,2}(\.[0-9]+)?%)' "${files[@]}" 2>/dev/null;
                    grep -H -n -E 'globalAlpha *=[^=]' "${files[@]}" 2>/dev/null | grep -v -E 'globalAlpha *= *1(\.0+)?([^.0-9]|$)'; } )"

# functional colours, named colours in a colour property, and canvas colour strings
report "rgb, hsl, oklch, color-mix or color()" "$(grep -H -n -i -E '(^|[^a-z-])(rgba?|hsla?|hwb|lab|lch|oklch|oklab|color-mix|color)\(' "${files[@]}" 2>/dev/null \
  | grep -v -i -E 'var\(--|\.color\(' )"
report "named colour" "$(grep -H -n -o -i -E "((^|[^a-z-])(color|background(-color)?|border(-[a-z]+)?(-color)?|fill|stroke|outline(-color)?) *: *($NAMES)\b|(fillStyle|strokeStyle) *= *['\"]($NAMES)['\"])" "${files[@]}" 2>/dev/null)"

if [ $fail -eq 0 ]; then echo "PASS"; else echo "FAIL"; exit 1; fi
