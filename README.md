# Linear themes for Orca

Unofficial light and dark themes for [Orca](https://github.com/stablyai/orca), inspired by [Linear](https://linear.app). **Not affiliated with or endorsed by Linear.** Linear is a trademark of its owner.

| Linear Dark | Linear Light |
| --- | --- |
| ![Linear Dark in Orca’s editor](screenshots/dark.png) | ![Linear Light in Orca’s editor](screenshots/light.png) |
| **Linear Magic Blue** | **Linear Pure Light** |
| ![Linear Magic Blue in Orca’s editor](screenshots/magic-blue.png) | ![Linear Pure Light in Orca’s editor](screenshots/pure-light.png) |
| **Linear Classic Dark** | **Linear Midnight** |
| ![Linear Classic Dark in Orca’s editor](screenshots/classic-dark.png) | ![Linear Midnight in Orca’s editor](screenshots/midnight.png) |
| **Linear Dark terminal** | **Linear Light terminal** |
| ![Linear Dark terminal palette](screenshots/terminal-dark.png) | ![Linear Light terminal palette](screenshots/terminal-light.png) |

| Theme | Interface | Syntax | Terminal palette |
| --- | --- | --- | --- |
| **Linear Light** | Light | Linear Light | Linear Light |
| **Linear Pure Light** | Pure Light | Linear Light | Linear Pure Light |
| **Linear Colorblind Light** | Light | Linear Light, blue and amber diffs | Use Linear Light |
| **Linear Dark** | Dark | Linear Dark | Linear Dark |
| **Linear Magic Blue** | Magic Blue | Linear Dark | Linear Magic Blue |
| **Linear Classic Dark** | Classic Dark | Linear Dark | Linear Classic Dark |
| **Linear Midnight** | Dark | Linear Midnight | Use Linear Dark |
| **Linear Colorblind Dark** | Dark | Linear Dark, blue and amber diffs | Use Linear Dark |

## Install

In Orca, open **Plugins** and search for **Linear Themes**, or run

```sh
orca plugin install https://github.com/nivaldomcj/orca-linear-theme
```

## Try it locally

Use Orca 1.4.246 or newer with plugins enabled. From the root of this repository, run

```sh
orca plugin dev load .
```

1. In **Settings → Appearance**, choose a **Light theme** and a **Dark theme**.
2. To change only the editor, choose a variant under **Light editor theme** or **Dark editor theme**. Open [preview.ts](examples/preview.ts) to compare the syntax colors.
3. In **Settings → Terminal → Terminal themes**, choose the matching palettes. Run [palette.sh](examples/palette.sh) to see all 16 colors.

To remove the themes, switch back to your previous ones and run `orca plugin dev unload .`.

## Differences from Linear

- Orca drops low-contrast colors, so ignored files are slightly stronger than Linear's.
- Midnight's comments are brighter and the light themes' type names are darker than Linear's, so they stay readable on added and removed lines.
- Linear's links use the text color with an underline. Here they are blue or indigo, so they stand out in Orca.
- Linear has no terminal. The ANSI palettes are assembled from its interface and syntax colors.
- Linear and Orca split code into tokens differently, so some words may be colored differently.

## Change a color

Edit the palettes in [build-themes.mjs](scripts/build-themes.mjs), not the files in `themes/`. Then run

```sh
node scripts/build-themes.mjs
orca plugin validate .
orca plugin test .
```

## License

[MIT](LICENSE). It covers this repository's files, not Linear's name or brand.
