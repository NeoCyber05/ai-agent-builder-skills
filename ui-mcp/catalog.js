export const sections = [
  'components',
  'screens',
  'blocks',
  'illustrations',
  'motion',
]
export const local = (item) => item.tier === 'Free' || item.tier === 'Pro'
export const fileOf = (item, style = 'clean') =>
  item.section +
  '/' +
  item.id +
  (style === 'clean' && item.clean ? '-clean' : '') +
  '.tsx'

export function implementationPrompt(item, style, image) {
  const intro =
    'Implement ' +
    item.name +
    ' in the current project. Use agent-ui MCP with id "' +
    item.id +
    '". Read get_ui for usage and interaction requirements. '
  const visual =
    image === 'attached'
      ? 'Use the attached gallery screenshot as the visual reference. '
      : image
        ? 'Call get_preview to inspect the gallery screenshot. '
        : ''
  const method =
    item.tier === 'Free'
      ? 'Call get_source with style "' +
        (item.clean ? style : 'classic') +
        '". Copy the MIT component including its license. Keep its styles and behavior and adapt the props to project data. '
      : 'Call get_source with source="local" for the existing independent React demo. Adapt its mock data and controls to the project. Compare with the reference. Never substitute an image for the UI. '
  return (
    intro +
    visual +
    method +
    'Match the layout, type, colors and spacing. Test keyboard interaction and compare desktop and mobile renders. Report any inferred behavior or missing integrations.'
  )
}

export function search(
  items,
  { query = '', section, tier, localOnly = false } = {},
) {
  const q = query.toLowerCase().trim().replaceAll('-', ' ')
  const words = q.split(/\s+/)
  return items
    .filter((i) => {
      if (
        (section && i.section !== section) ||
        (tier && i.tier !== tier) ||
        (localOnly && !local(i))
      )
        return false
      const text = [
        i.name,
        i.category,
        i.section,
        i.description,
        i.id.replaceAll('-', ' '),
      ]
        .join(' ')
        .toLowerCase()
      return words.every((w) => text.includes(w))
    })
    .sort((a, b) => score(b) - score(a))
  function score(i) {
    const name = i.name.toLowerCase()
    return name === q ? 3 : name.startsWith(q) ? 2 : name.includes(q) ? 1 : 0
  }
}
