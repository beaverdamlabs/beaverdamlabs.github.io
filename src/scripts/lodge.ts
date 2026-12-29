// Pointing at a stick, or tapping it, says what it stands for.
const lodge = document.querySelector('.lodge'), line = document.querySelector('.count');
if (lodge && line) {
  const total = line.textContent;
  let held: Element | null = null;
  const show = (stick: Element | null) => {
    if (stick === held) return;
    held?.removeAttribute('class');
    stick?.setAttribute('class', 'held');
    held = stick;
    line.textContent = stick?.getAttribute('data-label') ?? total;
  };
  const under = (e: Event) => (e.target as Element).closest('[data-label]');
  lodge.addEventListener('pointerover', (e) => show(under(e)));
  lodge.addEventListener('pointerleave', (e) => { if ((e as PointerEvent).pointerType === 'mouse') show(null); });
  document.addEventListener('pointerdown', (e) => show(under(e)));
}
