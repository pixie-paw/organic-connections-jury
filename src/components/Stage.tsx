// Draws every slide at 1920 × 1080, the size of the Figma frames, and scales it to fit the screen.
// On a 1920 × 1080 projector the scale is exactly 1.
import { createSignal, onCleanup, onMount, type JSX } from 'solid-js';

export const STAGE_W = 1920;
export const STAGE_H = 1080;

export default function Stage(props: { children: JSX.Element }) {
  const [scale, setScale] = createSignal(1);
  const fit = () => setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));

  onMount(() => {
    fit();
    window.addEventListener('resize', fit);
  });
  onCleanup(() => window.removeEventListener('resize', fit));

  return (
    <div class="viewport">
      <div
        class="stage"
        style={{
          width: `${STAGE_W}px`,
          height: `${STAGE_H}px`,
          transform: `translate(-50%, -50%) scale(${scale()})`,
        }}
      >
        {props.children}
      </div>
    </div>
  );
}
