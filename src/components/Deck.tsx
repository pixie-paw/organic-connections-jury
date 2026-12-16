// Shows the current slide and handles the keys.
import { createSignal, onCleanup, onMount, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { slides } from '../slides';
import { goToSlideNumber, next, prev, slideIndex, startDeck } from '../state/deck';

startDeck(slides.length);

export default function Deck() {
  // Digits typed in a row, for "type a number and press Enter"
  const [typed, setTyped] = createSignal('');

  const onKey = (e: KeyboardEvent) => {
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
      e.preventDefault();
      setTyped('');
      next();
    } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      setTyped('');
      prev();
    } else if (/^[0-9]$/.test(e.key)) {
      setTyped((t) => (t + e.key).slice(-2));
    } else if (e.key === 'Enter' && typed()) {
      goToSlideNumber(Number(typed()));
      setTyped('');
    } else if (e.key === 'Escape') {
      setTyped('');
    }
  };

  onMount(() => window.addEventListener('keydown', onKey));
  onCleanup(() => window.removeEventListener('keydown', onKey));

  return (
    <>
      <Dynamic component={slides[slideIndex()]} />
      <Show when={typed()}>
        <div class="jump-hint">Go to slide {typed()} (Enter)</div>
      </Show>
    </>
  );
}
