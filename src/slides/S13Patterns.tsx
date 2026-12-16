// Slide 13: trying out different patterns (Figma frame "Jury 13 · Design · Trying out different patterns")
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S13Patterns.css';

const patterns = [
  { name: 'Rhizomorphic', file: 'rhizomorphic' },
  { name: 'Cottony', file: 'cottony' },
  { name: 'Rings', file: 'rings' },
  { name: 'Foraging fan', file: 'foraging-fan' },
];

export default function S13Patterns() {
  return (
    <section class="slide patterns">
      <Wordmark />
      <SectionTag name="DESIGN" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Trying out different patterns
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1700px', 'line-height': '40px' }}>
        People who grow mycelium usually grow it in round dishes. We used that idea to try out different growth
        patterns around each keystone, to find a prettier mycelium pattern for our installation.
      </p>

      <div class="patterns-row">
        <For each={patterns}>
          {(p) => (
            <div class="patterns-item">
              <img src={`slides/13/${p.file}.jpg`} alt={`Mycelium growth contained in a round shape: ${p.name.toLowerCase()} pattern`} />
              <p class="patterns-name">{p.name}</p>
            </div>
          )}
        </For>
      </div>

      <Footer />
    </section>
  );
}
