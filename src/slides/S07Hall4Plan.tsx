// Slide 7: Hall 4 from above, the top view with a legend (Figma frame "Jury 07 · UX · Hall 4 from above")
// The sketch of the top view is exported from Figma as one picture; the legend is real text.
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S07Hall4Plan.css';

const legend = [
  { title: 'Keystones', text: '4 stones you touch, 100 cm high, with the touch area on top. Set in a zig-zag, at least 160 cm apart.' },
  { title: 'Hanging stones', text: 'Decorative stones hanging above the main canvas.' },
  { title: 'Floor projection', text: 'The network, projected onto the main canvas and the interaction zone from a truss at about 5 m.' },
  { title: 'Overhead cameras', text: 'They follow people’s feet in the interaction zone, and a soft light follows each step.' },
  { title: 'Plant walls', text: 'Green walls from the client, between the installation and the stands.' },
];

export default function S07Hall4Plan() {
  return (
    <section class="slide plan">
      <Wordmark />
      <div class="tag" style={{ right: '160px', top: '66px' }}>
        HALL 4 · MAIN INSTALLATION
      </div>
      <SectionTag name="UX" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Hall 4 from above
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1500px', 'line-height': '40px' }}>
        Visitors walk in from the corridor and pass three zones.
      </p>

      <img
        class="plan-drawing"
        src="slides/07/hall4-plan.png"
        alt="Top view of Hall 4: the main canvas with keystones K1 to K4 in a zig-zag, the interaction zone and the awareness zone, each 4 m wide and 7 m deep, with plant walls on the left and the entrance from the corridor on the right"
      />

      <div class="plan-legend">
        <For each={legend}>
          {(item, i) => (
            <div class="plan-legend-row">
              <div class="plan-legend-dot">{i() + 1}</div>
              <div class="plan-legend-text">
                <p class="plan-legend-title">{item.title}</p>
                <p class="body plan-legend-desc">{item.text}</p>
              </div>
            </div>
          )}
        </For>
      </div>

      <Footer />
    </section>
  );
}
