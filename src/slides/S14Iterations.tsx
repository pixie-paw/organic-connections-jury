// Slide 14: we tried many times (Figma frame "Jury 14 · Design · We tried many times")
// A 12 x 5 grid of 60 tryouts from the FigJam "Tryouts" section, no numbers or captions on purpose.
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S14Iterations.css';

const iterations = Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(2, '0'));

export default function S14Iterations() {
  return (
    <section class="slide iterations">
      <Wordmark />
      <SectionTag name="DESIGN" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        We tried many times
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />

      <div class="iterations-grid">
        <For each={iterations}>
          {(n) => <img src={`slides/14/${n}.jpg`} alt={`Visual tryout ${Number(n)} of 60`} />}
        </For>
      </div>

      <Footer />
    </section>
  );
}
