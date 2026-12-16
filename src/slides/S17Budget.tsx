// Slide 17: budget (Figma frame "Jury 17 · Budget")
// Bars: solid part = lowest price, light part = up to the highest price. All bars share one scale.
import { For, Show } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S17Budget.css';

const parts = [
  { name: 'Hall 4', what: '(projectors, cameras, computer, licence)', low: 6070, high: 6370, label: '€6,070 to 6,370' },
  { name: 'Hall 5', what: '(projector, canvases, stage, mini PC)', low: 2835, high: 3195, label: '€2,835 to 3,195' },
  { name: 'Keystones', what: '(materials and electronics)', low: 855, high: 1015, label: '€855 to 1,015' },
  { name: 'Corridor', what: '(LED strips, profiles, controller)', low: 552, high: 797, label: '€552 to 797' },
  { name: 'Hanging stones', what: '(same build, no electronics)', low: 240, high: 240, label: '€240' },
];

const toDiscuss = [
  'Cabling for the projectors, cameras and stones',
  'Power for the LEDs, projectors and computers',
  'What the corridor LEDs get mounted on',
  'Hanging the Hall 5 canvases on their truss',
];

// The biggest part (Hall 4 at its highest) fills 400px
const px = (euro: number) => `${(euro * 400) / 6370}px`;

export default function S17Budget() {
  return (
    <section class="slide budget">
      <Wordmark />
      <SectionTag name="BUDGET" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Budget
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />

      <p class="budget-total">€10,552 to €11,617</p>
      <p class="budget-of">of our €12,000 budget</p>

      <div class="budget-bars">
        <For each={parts}>
          {(p) => (
            <div class="budget-row">
              <div>
                <p class="budget-name">{p.name}</p>
                <p class="budget-what">{p.what}</p>
              </div>
              <div class="budget-bar">
                <div class="budget-low" style={{ width: px(p.low) }} />
                <Show when={p.high > p.low}>
                  <div class="budget-range" style={{ width: px(p.high - p.low) }} />
                </Show>
              </div>
              <p class="budget-amount">{p.label}</p>
            </div>
          )}
        </For>
      </div>

      <div class="card budget-discuss">
        <p class="budget-discuss-title">Still to discuss with A@W</p>
        <p class="budget-discuss-sub">Not covered in the budget yet</p>
        <For each={toDiscuss}>
          {(item, i) => (
            <div class="budget-item">
              <p class="budget-item-num">{String(i() + 1).padStart(2, '0')}</p>
              <p class="body budget-item-text">{item}</p>
            </div>
          )}
        </For>
      </div>

      <Footer />
    </section>
  );
}
