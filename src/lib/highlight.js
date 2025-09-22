export function applyHighlight() {
  const sel = window.getSelection?.()
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return
  const range = sel.getRangeAt(0)

  // Extract selection and wrap in <mark class="hl">
  const fragment = range.extractContents()
  const mark = document.createElement('mark')
  mark.className = 'hl'
  mark.appendChild(fragment)
  range.insertNode(mark)

  // Move caret after the mark
  sel.removeAllRanges()
  const after = document.createRange()
  after.setStartAfter(mark)
  after.collapse(true)
  sel.addRange(after)
}

export function removeHighlight() {
  const sel = window.getSelection?.()
  if (!sel || sel.rangeCount === 0) return

  // If selection is inside a <mark>, unwrap it
  let node = sel.anchorNode
  if (!node) return
  if (node.nodeType === Node.TEXT_NODE) node = node.parentNode

  // Walk up to find nearest mark.hl
  while (node && node !== document && !(node.nodeName === 'MARK' && node.classList.contains('hl'))) {
    node = node.parentNode
  }
  if (!node || node === document) return

  const mark = node
  const parent = mark.parentNode
  while (mark.firstChild) parent.insertBefore(mark.firstChild, mark)
  parent.removeChild(mark)
}
