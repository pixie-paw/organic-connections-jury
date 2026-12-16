// Which slide is showing. Right arrow, Space and Page Down go forward; Left arrow and Page Up go back.
// Typing a number and pressing Enter jumps to that slide. The address keeps the slide number
// (#3 is slide 3), so a refresh stays on the same slide.
import { createSignal } from 'solid-js';
import { slides } from '../slides';

export const slideCount = slides.length;

const fromHash = () => {
  const n = Number(location.hash.slice(1));
  return Number.isInteger(n) && n >= 1 && n <= slideCount ? n - 1 : 0;
};

export const [slideIndex, setSlideIndex] = createSignal(fromHash());

function go(i: number) {
  if (i < 0 || i >= slideCount) return;
  setSlideIndex(i);
  history.replaceState(null, '', `#${i + 1}`);
}

export const next = () => go(slideIndex() + 1);
export const prev = () => go(slideIndex() - 1);
export const goToSlideNumber = (n: number) => go(n - 1);

window.addEventListener('hashchange', () => setSlideIndex(fromHash()));
