// Slide 16: what we use and why (Figma frame "Jury 16 · Dev · What we use and why")
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S16Dev.css';

const tools = [
  ['TouchDesigner', 'It runs the whole installation. It’s made for live visuals with sensors and projectors.'],
  ['Browser sketches first', 'It helped trying an idea in minutes, then we built the chosen one in TouchDesigner.'],
  ['A small ESP32 board in each keystone', 'It senses the touch. One board per stone, so touches don’t get mixed up.'],
  ['A depth camera above the interaction zone', 'It sees where people walk, even in a dark hall.'],
  ['Projectors straight above the floor', 'The visuals get projected on the floor without being stretched.'],
  ['One network cable per stone', 'It carries the touch signal and the power, and it reaches 100 m (USB only reaches about 4 m).'],
  ['A light controller for the corridor LEDs', 'It’s the standard way to drive stage lights from a computer.'],
  ['A recorded video in Hall 5', 'Better for reducing things that can go wrong.'],
];

export default function S16Dev() {
  return (
    <section class="slide dev">
      <Wordmark />
      <SectionTag name="DEV" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        What we use and why
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />

      <div class="dev-list">
        <For each={tools}>
          {([tool, why], i) => (
            <div class="dev-row">
              <p class="dev-num">{String(i() + 1).padStart(2, '0')}</p>
              <p class="dev-tool">{tool}</p>
              <p class="body dev-why">{why}</p>
            </div>
          )}
        </For>
      </div>

      <Footer />
    </section>
  );
}
