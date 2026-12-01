/**
 * Copies text and shows it worked: the label turns to "Copied" and the copy icon to a check for two
 * seconds. The button holds two icons (copy, then check) and a `[data-copy-label]` span.
 */
export async function copyWithFeedback(button: HTMLElement, text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Clipboard blocked: the text is still on screen to select by hand.
    return
  }
  const label = button.querySelector('[data-copy-label]')
  const [copyIcon, checkIcon] = button.querySelectorAll('svg')
  const original = button.dataset.label ?? label?.textContent ?? ''
  button.dataset.label = original
  if (label) label.textContent = button.dataset.copied ?? original
  copyIcon?.classList.add('hidden')
  checkIcon?.classList.remove('hidden')
  window.clearTimeout(Number(button.dataset.timer))
  button.dataset.timer = String(
    window.setTimeout(() => {
      if (label) label.textContent = original
      copyIcon?.classList.remove('hidden')
      checkIcon?.classList.add('hidden')
    }, 2000),
  )
}

/** Buttons with `data-copy="…"`, like "Copy address". */
export function initCopyButtons(): void {
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => copyWithFeedback(button, button.dataset.copy ?? ''))
  })
}
