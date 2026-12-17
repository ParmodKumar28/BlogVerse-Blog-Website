export const escapeHtml = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const findAncestor = (editor, tagNames) => {
  let node = window.getSelection()?.anchorNode;
  if (!editor || !node || !editor.contains(node)) return null;

  while (node && node !== editor) {
    if (tagNames.includes(node.nodeName.toLowerCase())) return node;
    node = node.parentNode;
  }
  return null;
};

export const getSelectionRange = (editor) => {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return null;
  const range = selection.getRangeAt(0);
  return editor.contains(range.commonAncestorContainer) ? range.cloneRange() : null;
};

export const restoreSelection = (editor, savedRange) => {
  editor.focus();
  const selection = window.getSelection();
  let range = savedRange;
  if (!range || !editor.contains(range.commonAncestorContainer)) {
    range = document.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
  }
  selection.removeAllRanges();
  selection.addRange(range);
};

export const exec = (command, value = null) => document.execCommand(command, false, value);
