// Slide 8: accessible for everyone (Figma frame "Jury 08 · UX · Accessible for everyone")
// The top view and side view sketches are exported from Figma as one picture; the numbers are real text.
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S08Accessible.css';

const stats = [
  { big: '160 cm', text: 'between stones, room for a 150 cm turning circle' },
  { big: '100 cm', text: 'tall stone with touch area, angled toward you, reachable standing or seated' },
  { big: '160 cm', text: 'open corridor through the middle' },
  { big: '2.20 m', text: 'minimum clearance under the hanging stones (ours hang at about 3 m)' },
  { big: '3 per second', text: 'at most for flashes, for people with photosensitive epilepsy' },
];

export default function S08Accessible() {
  return (
    <section class="slide accessible">
      <Wordmark />
      <div class="tag" style={{ right: '160px', top: '66px' }}>
        HALL 4 · MAIN INSTALLATION
      </div>
      <SectionTag name="UX" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Accessible for everyone
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1500px', 'line-height': '40px' }}>
        There’s no law for a temporary installation like ours, so we follow existing building and exhibition guidelines.
      </p>

      <img
        class="accessible-sketch"
        src="slides/08/accessibility-sketch.png"
        alt="Sketches: a top view with two stones 160 cm apart and a 150 cm turning circle between them, and a side view of a wheelchair user reaching the touch area of a 100 cm stone, within the 38 to 122 cm reach range"
      />

      <div class="accessible-stats">
        <For each={stats}>
          {(s, i) => (
            <>
              {i() > 0 && <div class="accessible-divider" />}
              <div class="accessible-stat">
                <p class="accessible-big">{s.big}</p>
                <p class="body accessible-text">{s.text}</p>
              </div>
            </>
          )}
        </For>
      </div>

      <p class="caption accessible-sources">
        Sources: CAWaB (2017), Ontwerpgids voor toegankelijke gebouwen · U.S. Department of Justice (2010), ADA Standards
        308.2 · W3C (2023), WCAG 2.2 SC 2.3.1
      </p>

      <Footer text={false} />
    </section>
  );
}
