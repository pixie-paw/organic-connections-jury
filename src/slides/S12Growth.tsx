// Slide 12: simulating how mycelium grows (Figma frame "Jury 12 · Design · Simulating how mycelium grows")
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S12Growth.css';

const stages = [
  '1. It starts from one point',
  '2. The tips branch out',
  '3. Thicker veins form',
  '4. Then it keeps spreading',
];

export default function S12Growth() {
  return (
    <section class="slide growth">
      <Wordmark />
      <SectionTag name="DESIGN" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Simulating how mycelium grows
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1700px', 'line-height': '40px' }}>
        Real mycelium grows from its tips and branches out to look for food. We built a tool in the browser to simulate
        that, so our visuals grow the way mycelium does in nature.
      </p>

      <div class="growth-row">
        <For each={stages}>
          {(name, i) => (
            <div class="growth-stage">
              <img src={`slides/12/growth-${i() + 1}.jpg`} alt={`Simulated mycelium, stage ${i() + 1}: ${name.slice(3).toLowerCase()}`} />
              <p class="growth-name">{name}</p>
            </div>
          )}
        </For>
      </div>

      <a class="body growth-link" href="https://pixie-paw.github.io/mycelium-dynamics" target="_blank" rel="noreferrer">
        Try the tool: pixie-paw.github.io/mycelium-dynamics
      </a>

      <Footer text={false} />
    </section>
  );
}
