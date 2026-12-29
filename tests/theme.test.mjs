import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { files, variants } from '../scripts/build-themes.mjs'

const readText = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const { themes, terminalThemes } = JSON.parse(readText('orca-plugin.json')).contributes

const rgba = hex => hex.slice(1).match(/../g).map(byte => parseInt(byte, 16))
function over(top, bottom) {
  const [r, g, b, a = 255] = rgba(top)
  return [r, g, b].map((c, i) => bottom[i] + (c - bottom[i]) * a / 255)
}
function luminance(rgb) {
  const [r, g, b] = rgb.map(byte => {
    const c = byte / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function assertContrast(label, text, surface, minimum, under = surface) {
  const back = over(surface, rgba(under))
  const [a, b] = [luminance(over(text, back)), luminance(back)]
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  assert.ok(ratio >= minimum, `${label}: ${text} on ${surface} has only ${ratio.toFixed(2)}:1 contrast`)
}

test('theme files match the palettes and stay under 16 KiB', () => {
  for (const [path, theme] of Object.entries(files)) {
    const text = readText(path)
    assert.deepEqual(JSON.parse(text), theme, `${path} is stale: run node scripts/build-themes.mjs`)
    assert.ok(Buffer.byteLength(text) <= 16 * 1024, path)
  }
})

test('the manifest registers every theme and terminal palette', () => {
  const entry = ({ id, title, file }, suffix = '') => ({ id: id + suffix, title, path: `themes/${file}${suffix}.json` })
  assert.deepEqual(themes, variants.map(variant => entry(variant)))
  assert.deepEqual(terminalThemes, variants.filter(variant => variant.terminal).map(variant => entry(variant, '-terminal')))
})

for (const { title, file, terminal } of variants) {
  test(`${title} meets Orca's contrast requirements`, () => {
    const { tokens: t, tokenColors } = files[`themes/${file}.json`]
    const canvas = t['--background']
    for (const { scope, settings } of tokenColors) {
      if (settings.foreground) assertContrast(scope[0], settings.foreground, t['--editor-surface'], 3)
    }
    for (const name of ['popover', 'primary', 'secondary', 'muted', 'accent', 'sidebar', 'tab-active', 'tab-inactive']) {
      assertContrast(name, t[`--${name}-foreground`], t[`--${name}`], 4.5)
    }
    assertContrast('muted text', t['--muted-foreground'], canvas, 4.5)
    assertContrast('link', t['--text-link'], canvas, 4.5)
    for (const name of ['--background', '--card', '--sidebar-accent', '--chat-user-message', '--chat-code-block']) {
      assertContrast(name, t['--foreground'], t[name], 4.5)
    }
    for (const name of ['--editor-selection', '--diff-added-background', '--diff-removed-background']) {
      if (t[name]) assertContrast(name, t['--foreground'], t[name], 4.5, canvas)
    }
    assertContrast('chat selection', t['--chat-selection-foreground'], t['--chat-selection'], 4.5, canvas)
    for (const surface of [canvas, t['--chat-code-block']]) {
      assertContrast('chat muted', t['--chat-muted-foreground'], surface, 4.5)
    }
    for (const name of Object.keys(t).filter(key => key.startsWith('--git-decoration-'))) {
      assertContrast(name, t[name], t['--sidebar'], 3)
    }
  })

  test(`${title} keeps every syntax color readable in diffs`, () => {
    const { tokens: t, tokenColors } = files[`themes/${file}.json`]
    const hex = rgb => '#' + rgb.map(c => Math.round(c).toString(16).padStart(2, '0')).join('')
    for (const kind of ['added', 'removed']) {
      // Orca paints changed text over the changed line, so new lines get both tints.
      const line = hex(over(t[`--diff-${kind}-background`], rgba(t['--editor-surface'])))
      const changed = hex(over(t[`--diff-${kind}-emphasis`], rgba(line)))
      for (const surface of [line, changed]) {
        assertContrast(`text on ${kind}`, t['--foreground'], surface, 4.5)
        for (const { scope, settings } of tokenColors) {
          if (settings.foreground) assertContrast(`${scope[0]} on ${kind}`, settings.foreground, surface, 3)
        }
      }
    }
  })

  if (terminal) test(`${title} terminal text is readable`, () => {
    const { terminal: c } = files[`themes/${file}-terminal.json`]
    assertContrast('text', c.foreground, c.background, 4.5)
    assertContrast('selection', c.selectionForeground, c.selectionBackground, 4.5)
    for (const name of Object.keys(c).filter(key => /red|green|yellow|blue|magenta|cyan|white$/i.test(key))) {
      assertContrast(name, c[name], c.background, 3)
    }
  })
}
