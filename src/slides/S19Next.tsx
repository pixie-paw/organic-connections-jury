// Slide 19: what's next (Figma frame "Jury 19 · What's next")
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S19Next.css';

const tests = [
  'Test with 2+ people at one stone',
  'Test with all 4 stones and the hanging stones at the real scale',
  'Test with a real wheelchair user',
  'Test with real visitors at the fair, with its noise, light and crowd',
  'Running for two full fair days without crashing',
];

const materials = ['Trevira CS stretch fabric', 'Aluminium frame', 'Fabric hardener', 'Conductive top for touch'];

export default function S19Next() {
  return (
    <section class="slide next">
      <Wordmark />
      <SectionTag name="FUTURE" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        What’s next
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />

      <div class="next-testing">
        <p class="next-heading">Future testing</p>
        <div class="next-list">
          <For each={tests}>
            {(t, i) => (
              <div class="next-row">
                <p class="next-num">{String(i() + 1).padStart(2, '0')}</p>
                <p class="body next-text">{t}</p>
              </div>
            )}
          </For>
        </div>
      </div>

      <div class="card next-sustain">
        <p class="next-heading">Sustainability</p>
        <p class="next-sub">Our keystones are made of</p>
        <For each={materials}>{(m) => <p class="next-material">{m}</p>}</For>
        <p class="next-explore">To explore</p>
        <p class="body next-question">Is it a good idea to build the stones from mycelium?</p>
      </div>

      <Footer />
    </section>
  );
}
