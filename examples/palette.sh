#!/bin/sh
# Shows the 16 ANSI colors of the active terminal palette.
swatch() {
    printf '%d  \033[%dm        \033[0m  \033[%dmAa\033[0m' "$1" "$(($1 + 10))" "$1"
}

printf '\n  %s\n\n' "${1:-Linear themes for Orca (unofficial)}"
printf '  %-11s %-18s %s\n' 'Color' 'Standard' 'Bright'
printf '  \033[90m-----------------------------------------------\033[0m\n'

code=30
for color in Black Red Green Yellow Blue Magenta Cyan White; do
    printf '  %-12s' "$color"
    swatch "$code"
    printf '   '
    swatch "$((code + 60))"
    printf '\n'
    code=$((code + 1))
done
printf '\n'
