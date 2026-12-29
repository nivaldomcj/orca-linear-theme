// Writes every file in themes/ from the palettes below. Run: node scripts/build-themes.mjs
// Edit colors here, not in themes/.
import { mkdirSync, writeFileSync } from 'node:fs'

// Surfaces, text and borders of each interface theme.
const surfaces = {
  light: {
    base: 'light', canvas: '#F9F9FA', sidebar: '#EFEFF0', card: '#FFFFFF', popover: '#FFFFFF', codeBlock: '#FFFFFF',
    quiet: '#EFEFF0', fill: '#E9E9EA', hover: '#E5E5E6', tabActive: '#F9F9FA',
    text: '#2F2F31', strong: '#1B1B1B', dim: '#5C5C5E', border: '#DEDEDE', outline: '#D3D3D3'
  },
  pureLight: {
    base: 'light', canvas: '#FFFFFF', sidebar: '#FFFFFF', card: '#FFFFFF', popover: '#FFFFFF', codeBlock: '#F8F8F8',
    quiet: '#F8F8F8', fill: '#F4F4F4', hover: '#F2F2F2', tabActive: '#F2F2F2',
    text: '#313231', strong: '#1C1C1C', dim: '#616261', border: '#EDEDED', outline: '#E5E5E5'
  },
  dark: {
    base: 'dark', canvas: '#121213', sidebar: '#09090A', card: '#161617', popover: '#1A1A1B', codeBlock: '#161617',
    quiet: '#161617', fill: '#17181A', hover: '#1A1A1B', tabActive: '#121213',
    text: '#E3E4E6', strong: '#FFFFFF', dim: '#959597', border: '#232426', outline: '#28282B'
  },
  magicBlue: {
    base: 'dark', canvas: '#191A23', sidebar: '#13131C', card: '#1D1E28', popover: '#21232D', codeBlock: '#1D1E28',
    quiet: '#1D1E28', fill: '#1F202B', hover: '#21232D', tabActive: '#191A23',
    text: '#E4E5ED', strong: '#FFFFFF', dim: '#9A9AA2', border: '#2D2E39', outline: '#32333F'
  },
  classicDark: {
    base: 'dark', canvas: '#1F2023', sidebar: '#18191C', card: '#232428', popover: '#28292D', codeBlock: '#232428',
    quiet: '#232428', fill: '#25262B', hover: '#28292D', tabActive: '#1F2023',
    text: '#E5E6EA', strong: '#FFFFFF', dim: '#9C9DA1', border: '#333439', outline: '#383A3F'
  }
}

// Interface accents and the 16 ANSI colors.
const accents = {
  light: {
    ring: '#6D78D5', selection: '#6E78D466', link: '#4656BB',
    green: '#007818', red: '#C31930', modified: '#C56000', renamed: '#4656BB', copied: '#057F7F',
    ignored: '#808183', // Linear's #9C9D9F is below Orca's 3:1 minimum
    ansi: ['#2F2F31', '#C31930', '#007818', '#8C6F00', '#4656BB', '#C92DA3', '#057F7F', '#5C5C5E',
      '#808183', '#D9343F', '#008A2A', '#C56000', '#516DDE', '#8E54CB', '#1196D0', '#1B1B1B']
  },
  dark: {
    ring: '#5E69D1', selection: '#5F69D266', link: '#8FA6FF',
    green: '#41BA56', red: '#FF6363', modified: '#F0BF00', renamed: '#8FA6FF', copied: '#83DCDC',
    ignored: '#6B6F76', // Linear's #565759 is below Orca's 3:1 minimum
    ansi: ['#565759', '#FF6363', '#41BA56', '#F0BF00', '#8FA6FF', '#CA9CFC', '#83DCDC', '#E3E4E6',
      '#6B6F76', '#FF8583', '#3DE261', '#FFDF9F', '#ADBAFF', '#F79CE0', '#76CFF6', '#FFFFFF']
  }
}

// Linear's Colorblind code themes keep the syntax colors and replace red/green diffs with amber/blue.
const colorblind = {
  light: {
    green: '#006CDB', red: '#8C6F00', modified: '#8E54CB', renamed: '#C92DA3',
    added: ['#47CFFF', 0.25, 0.25], removed: ['#FFEB3B', 0.4, 0.4]
  },
  dark: {
    green: '#3D9DF5', red: '#F0BF00', modified: '#CA9CFC', renamed: '#F79CE0',
    added: ['#007DEF', 0.2, 0.15], removed: ['#F0BF00', 0.12, 0.12]
  }
}

const syntax = {
  light: {
    comment: '#5E5E60', keyword: '#C92DA3', control: '#8E54CB', operator: '#303032', variable: '#516DDE',
    constant: '#516DDE', property: '#C56000', string: '#2F2F31', number: '#057F7F', function: '#057F7F',
    type: '#0C7FB2', primitive: '#0C7FB2', // Linear's #1196D0 is too light in diffs
    punctuation: '#303032'
  },
  dark: {
    comment: '#9C9DA0', keyword: '#F79CE0', control: '#CA9CFC', operator: '#E5E6E9', variable: '#8FA6FF',
    constant: '#8FA6FF', property: '#F7BF8B', string: '#FFDF9F', number: '#83DCDC', function: '#83DCDC',
    type: '#76CFF6', primitive: '#76CFF6', punctuation: '#E5E6E9'
  },
  magicBlue: {
    comment: '#A5A5AE', keyword: '#FD9EE5', control: '#CEA0FE', operator: '#E6E7F0', variable: '#95AAFE',
    constant: '#95AAFE', property: '#FBC18A', string: '#FEE1A6', number: '#81E0E0', function: '#81E0E0',
    type: '#74D3FB', primitive: '#74D3FB', punctuation: '#E6E7F0'
  },
  classicDark: {
    comment: '#A8A9AE', keyword: '#FD9FE5', control: '#CEA1FE', operator: '#E7E9EE', variable: '#96ABFE',
    constant: '#96ABFE', property: '#FBC18A', string: '#FEE2A9', number: '#81E0E0', function: '#81E0E0',
    type: '#75D3FC', primitive: '#75D3FC', punctuation: '#E7E9EE'
  },
  midnight: {
    comment: '#808184', // Linear's #585A5C is hard to read, above all in diffs
    keyword: '#7F82E7', control: '#7F82E7', operator: '#7F82E7', variable: '#E2E4E7',
    constant: '#7F82E7', property: '#E2E4E7', string: '#88BCF8', number: '#88BCF8', function: '#8C97E3',
    type: '#E5E6E9', primitive: '#B8C1FF', punctuation: '#E5E6E9'
  }
}
syntax.pureLight = { ...syntax.light, comment: '#616261', operator: '#313231', punctuation: '#313231' }

export const variants = [
  { id: 'inline-light', title: 'Linear Light', file: 'light', surface: 'light', syntax: 'light', terminal: true },
  { id: 'inline-pure-light', title: 'Linear Pure Light', file: 'pure-light', surface: 'pureLight', syntax: 'pureLight', terminal: true },
  { id: 'inline-colorblind-light', title: 'Linear Colorblind Light', file: 'colorblind-light', surface: 'light', syntax: 'light', colorblind: true },
  { id: 'inline-dark', title: 'Linear Dark', file: 'dark', surface: 'dark', syntax: 'dark', terminal: true },
  { id: 'inline-magic-blue', title: 'Linear Magic Blue', file: 'magic-blue', surface: 'magicBlue', syntax: 'magicBlue', terminal: true },
  { id: 'inline-classic-dark', title: 'Linear Classic Dark', file: 'classic-dark', surface: 'classicDark', syntax: 'classicDark', terminal: true },
  { id: 'inline-midnight', title: 'Linear Midnight', file: 'midnight', surface: 'dark', syntax: 'midnight' },
  { id: 'inline-colorblind-dark', title: 'Linear Colorblind Dark', file: 'colorblind-dark', surface: 'dark', syntax: 'dark', colorblind: true }
]

// Tints of changed lines and of changed text, which Orca paints on top of the line tint.
// Orca's defaults are stronger and make comments and types hard to read.
const diffTint = { light: 0.08, dark: 0.12 }

const alpha = (hex, opacity) => hex + Math.round(opacity * 255).toString(16).padStart(2, '0').toUpperCase()

function blend(top, bottom) {
  const bytes = hex => hex.slice(1).match(/../g).map(byte => parseInt(byte, 16))
  const [r, g, b, a] = bytes(top)
  const under = bytes(bottom)
  return '#' + [r, g, b].map((c, i) => Math.round(under[i] + (c - under[i]) * a / 255).toString(16).padStart(2, '0')).join('').toUpperCase()
}

function tokenColors(c) {
  const rule = (foreground, ...scope) => ({ scope, settings: { foreground } })
  const style = (fontStyle, ...scope) => ({ scope, settings: { fontStyle } })
  return [
    rule(c.variable, 'variable', 'support.variable'),
    rule(c.punctuation, 'punctuation', 'meta.brace'),
    rule(c.keyword, 'keyword', 'storage', 'entity.name.tag', 'keyword.operator.new', 'keyword.operator.expression'),
    rule(c.control, 'keyword.control'),
    rule(c.operator, 'keyword.operator'),
    rule(c.constant, 'constant', 'support.constant'),
    rule(c.number, 'constant.numeric'),
    rule(c.property, 'variable.other.property', 'variable.other.object.property', 'variable.other.constant.property',
      'variable.object.property', 'variable.parameter', 'variable.language', 'meta.object-literal.key',
      'support.type.property-name', 'entity.other.attribute-name', 'variable.other.normal.shell', 'variable.other.assignment.shell'),
    rule(c.function, 'entity.name.function', 'support.function'),
    rule(c.type, 'entity.name.type', 'entity.name.class', 'entity.name.namespace', 'entity.other.inherited-class', 'support.class', 'support.type'),
    rule(c.primitive, 'support.type.primitive', 'support.type.builtin', 'storage.type.primitive', 'keyword.type'),
    rule(c.string, 'string', 'punctuation.definition.string', 'markup.inline.raw', 'constant.character.escape'),
    rule(c.comment, 'comment', 'punctuation.definition.comment', 'markup.quote'),
    rule(c.keyword, 'markup.heading', 'entity.name.section'),
    rule(c.type, 'markup.underline.link'),
    rule(c.added, 'markup.inserted', 'punctuation.definition.inserted'),
    rule(c.removed, 'markup.deleted', 'punctuation.definition.deleted'),
    style('bold', 'markup.bold', 'markup.heading'),
    style('italic', 'markup.italic')
  ]
}

function appTheme(variant) {
  const s = surfaces[variant.surface]
  const a = { ...accents[s.base], ...(variant.colorblind ? colorblind[s.base] : {}) }
  const c = syntax[variant.syntax]
  const tint = diffTint[s.base]
  const [added, addedLine, addedText] = a.added ?? [a.green, tint, tint]
  const [removed, removedLine, removedText] = a.removed ?? [a.red, tint, tint]
  const tokens = {
    '--background': s.canvas, '--foreground': s.text, '--editor-surface': s.canvas, '--editor-selection': a.selection,
    '--card': s.card, '--popover': s.popover, '--popover-foreground': s.text,
    '--primary': '#5E6AD2', '--primary-foreground': '#FFFFFF',
    '--secondary': s.fill, '--secondary-foreground': s.text,
    '--muted': s.quiet, '--muted-foreground': s.dim,
    '--accent': s.hover, '--accent-foreground': s.strong,
    '--border': s.border, '--floating-border': s.outline, '--input': s.outline, '--ring': a.ring, '--text-link': a.link,
    '--sidebar': s.sidebar, '--sidebar-foreground': s.text, '--sidebar-accent': s.hover,
    '--worktree-sidebar': s.sidebar, '--worktree-sidebar-section-divider': s.border,
    '--tab-bar': s.sidebar, '--tab-active': s.tabActive, '--tab-active-foreground': s.strong,
    '--tab-inactive': s.sidebar, '--tab-inactive-foreground': s.dim,
    '--split-divider': s.border, '--split-divider-hover': a.ring,
    '--chat-user-message': s.hover, '--chat-bold-foreground': s.strong, '--chat-muted-foreground': s.dim,
    '--chat-code-block': s.codeBlock, '--chat-selection': a.selection, '--chat-selection-foreground': s.strong,
    '--git-decoration-added': a.green, '--git-decoration-untracked': a.green, '--git-decoration-modified': a.modified,
    '--git-decoration-deleted': a.red, '--git-decoration-renamed': a.renamed, '--git-decoration-copied': a.copied,
    '--git-decoration-ignored': a.ignored,
    '--diff-added': a.green, '--diff-removed': a.red,
    '--diff-added-background': alpha(added, addedLine), '--diff-added-emphasis': alpha(added, addedText),
    '--diff-removed-background': alpha(removed, removedLine), '--diff-removed-emphasis': alpha(removed, removedText),
    '--chart-1': '#5E6AD2', '--chart-2': a.copied, '--chart-3': a.modified, '--chart-4': c.control, '--chart-5': a.red
  }
  return { schemaVersion: 1, base: s.base, tokens, tokenColors: tokenColors({ ...c, added: a.green, removed: a.red }) }
}

function terminalTheme(variant) {
  const s = surfaces[variant.surface]
  const a = accents[s.base]
  const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
  const keys = [...names, ...names.map(name => 'bright' + name[0].toUpperCase() + name.slice(1))]
  return {
    schemaVersion: 1,
    mode: s.base,
    terminal: {
      background: s.canvas, foreground: s.text, cursor: s.text, cursorAccent: s.canvas,
      selectionBackground: blend(a.selection, s.canvas), selectionForeground: s.strong,
      ...Object.fromEntries(keys.map((key, i) => [key, a.ansi[i]]))
    }
  }
}

export const files = Object.fromEntries(variants.flatMap(variant => [
  [`themes/${variant.file}.json`, appTheme(variant)],
  ...(variant.terminal ? [[`themes/${variant.file}-terminal.json`, terminalTheme(variant)]] : [])
]))

if (import.meta.main ?? process.argv[1]?.endsWith('build-themes.mjs')) {
  mkdirSync(new URL('../themes/', import.meta.url), { recursive: true })
  for (const [path, theme] of Object.entries(files)) {
    writeFileSync(new URL('../' + path, import.meta.url), JSON.stringify(theme, null, 2) + '\n')
  }
  console.log(`Wrote ${Object.keys(files).length} files`)
}
