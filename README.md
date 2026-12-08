# High Ocean

A dark theme on a deep ocean blue, with soft clay, sage, sand, sky, lilac and teal accents. A muted ocean blue (`#3d566a`) marks selections.

<img src="preview.svg" alt="High Ocean: a code sample and the 16 terminal colors on a deep blue background" width="760">

<img src="screenshot-vscode.png" alt="High Ocean in VS Code, showing JavaScript with lilac keywords, sky functions and sage strings" width="760">

- Every text color reads at 5:1 contrast or better on the background.
- One palette for the terminal and the editor, so they match side by side.
- Pairs well with [Maple Mono](https://github.com/subframe7536/maple-font), a rounded, easy-to-read coding font (`brew install --cask font-maple-mono-nf`, then `font-family = Maple Mono NF`).

## Colors

| Role | Color |
|---|---|
| Background | `#1f2d3a` |
| Text | `#e3e7ea` |
| Selection | `#3d566a` |
| Red (clay) | `#ec8a7a` |
| Green (sage) | `#9bcf86` |
| Yellow (sand) | `#e3c07a` |
| Blue (sky) | `#78b2e8` |
| Magenta (lilac) | `#c39be0` |
| Cyan (teal) | `#6fcfc4` |
| Dim text | `#8fa1b0` |

## Install

### Ghostty (and cmux)

1. Copy the theme into your themes folder:

   ```sh
   mkdir -p ~/.config/ghostty/themes && cp "ghostty/High Ocean" ~/.config/ghostty/themes/
   ```

2. Add this line to `~/.config/ghostty/config`:

   ```
   theme = High Ocean
   ```

3. Reload the config: Cmd+Shift+, in Ghostty or cmux.

### iTerm2

1. Open **Settings → Profiles → Colors → Color Presets → Import**.
2. Pick `iterm/High Ocean.itermcolors`.
3. Choose **High Ocean** from the same menu.

### VS Code

The extension isn't on the Marketplace yet. Install it from this folder:

```sh
cp -R vscode ~/.vscode/extensions/high-ocean-theme-0.1.0
```

Restart VS Code, then pick **High Ocean** with Cmd+K Cmd+T.

## Variants

`ghostty/` also holds two variants built from other palettes:

- **High Ocean Earth:** warm plum, coyote sand and forest green accents.
- **High Ocean Tide:** cool indigo and teal accents.

Both use a lighter mid-ocean background (`#3d566a`).

## Editing the colors

`ghostty/High Ocean` is the source. After changing it, regenerate the other formats:

```sh
node build.mjs
```

It writes `iterm/High Ocean.itermcolors`, `yaml/High Ocean.yml` (the format [iTerm2-Color-Schemes](https://github.com/mbadolato/iTerm2-Color-Schemes) takes), `vscode/themes/high-ocean-color-theme.json` and `preview.svg`. It needs Node 18 or newer and no packages.

`preview.png` is the same image for the VS Code Marketplace, which doesn't allow SVG. Regenerate it from `preview.svg` on macOS:

```sh
qlmanage -t -s 1600 -o /tmp preview.svg && sips --cropOffset 1 1 -c 716 1600 /tmp/preview.svg.png --out preview.png
```

To package the VS Code extension:

```sh
cd vscode && npx @vscode/vsce@4.1.1 package
```

To publish it, run the **Publish VS Code extension** workflow from the Actions tab. It uses the Marketplace's Trusted Publishing, so it needs no token. Raise `version` in `vscode/package.json` first; the Marketplace rejects a version it already has.

## License

[MIT](LICENSE)
