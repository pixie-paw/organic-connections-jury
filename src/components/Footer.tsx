// The bottom line of a slide: "BACHELOR'S THESIS", "2026" and, from slide 2 on, the slide counter.
// Some slides need the room at the bottom, so they leave out the text (text={false}) and keep the counter.
import { Show } from 'solid-js';
import { slideCount, slideIndex } from '../state/deck';

const twoDigits = (n: number) => String(n).padStart(2, '0');

export default function Footer(props: { counter?: boolean; text?: boolean }) {
  return (
    <>
      <Show when={props.text !== false}>
        <p class="footer-text" style={{ left: '80px' }}>
          BACHELOR’S THESIS
        </p>
        <p class="footer-text" style={{ left: '377px' }}>
          2026
        </p>
      </Show>
      <Show when={props.counter !== false}>
        <div class="counter">
          <p class="counter-now">{twoDigits(slideIndex() + 1)}</p>
          <div class="counter-bar" />
          <p class="counter-total">/ {slideCount()}</p>
        </div>
      </Show>
    </>
  );
}
