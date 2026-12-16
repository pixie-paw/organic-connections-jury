// Slide 10: why we chose stones instead of walls
// (Figma frame "Jury 10 · Design · Why we chose stones instead of walls")
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S10Stones.css';

const reasons = [
  {
    title: 'People can walk through it',
    text: 'The stones stand on the floor, so people walk between them instead of past a wall.',
  },
  {
    title: 'It’s clear where to touch',
    text: 'Rounded stones at hand height show where to interact, without any text.',
  },
  {
    title: 'We found it worked elsewhere',
    text: 'The closest example we found was teamLab’s Resonating Microcosms, glowing ovoids at the Maison&Objet design fair (2022). We kept our own look.',
  },
];

export default function S10Stones() {
  return (
    <section class="slide stones">
      <Wordmark />
      <SectionTag name="DESIGN" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Why we chose stones instead of walls
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1700px', 'line-height': '40px' }}>
        The brief asked for two 7 × 3 m walls. We learned that the walls were actually optional, and that something that
        doesn’t block the way would be much better.
      </p>

      <div class="stones-compare">
        <div class="stones-col">
          <div class="tag stones-tag">THE BRIEF</div>
          <img class="stones-img" src="slides/10/brief-wall.jpg" alt="A 7 by 3 m wall in a fair hall with our visuals projected on it" style={{ width: '790px' }} />
          <p class="body stones-caption">What the brief asked for</p>
        </div>
        <svg class="stones-arrow" width="63" height="31" viewBox="0 0 63 31" fill="none" aria-hidden="true">
          <path d="M1.5 15.5H61.5M47.5 29.5L61.5 15.5L47.5 1.5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="white" />
        </svg>
        <div class="stones-col">
          <div class="tag stones-tag">OUR VERSION</div>
          <img class="stones-img" src="slides/10/our-version.jpg" alt="3D render of our four keystones standing on the floor projection" style={{ width: '788px' }} />
          <p class="body stones-caption">What we designed</p>
        </div>
      </div>

      <div class="stones-reasons">
        <For each={reasons}>
          {(r) => (
            <div class="stones-reason">
              <p class="stones-reason-title">{r.title}</p>
              <p class="body stones-reason-text">{r.text}</p>
            </div>
          )}
        </For>
      </div>

      <Footer />
    </section>
  );
}
