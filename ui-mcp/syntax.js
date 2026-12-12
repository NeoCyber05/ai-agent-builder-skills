import hljs from 'highlight.js/lib/core'
import ts from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('typescript', ts)
export const highlight = (text) =>
  hljs.highlight(text, { language: 'typescript', ignoreIllegals: true }).value
