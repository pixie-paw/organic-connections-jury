// Slide 9: insights from testing (Figma frame "Jury 09 · UX · Insights from testing")
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S09Testing.css';

const insights = [
  { big: '21 of 22', size: 48, text: 'named plants, roots or branches by themselves, so they got that it’s about nature and connections.' },
  { big: '“A Patronus from Harry Potter”', size: 32, text: 'is what one person said it looked like.' },
  { big: '16 of 22', size: 48, text: 'said the visuals show the idea well or very well.' },
];

export default function S09Testing() {
  return (
    <section class="slide testing">
      <Wordmark />
      <div class="tag" style={{ right: '157px', top: '66px' }}>
        SURVEY
      </div>
      <SectionTag name="UX" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Insights from testing
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1500px', 'line-height': '40px' }}>
        To test our visual style, A@W shared our online survey with their network. 22 people watched a 20-second video
        and answered how much, in their view, our installation was clear enough, and fitting for the trade fair.
      </p>

      <div class="testing-insights">
        <For each={insights}>
          {(item) => (
            <div class="testing-insight">
              <p class="testing-big" style={{ 'font-size': `${item.size}px` }}>
                {item.big}
              </p>
              <p class="body testing-text">{item.text}</p>
            </div>
          )}
        </For>
      </div>

      <div class="testing-column" style={{ left: '680px' }}>
        <div class="tag testing-tag-small">+ 3 TESTING ROUNDS WITH A CARDBOARD PROTOTYPE</div>
        <img class="testing-img" src="slides/09/cardboard-test.jpg" alt="Our cardboard prototype: cardboard keystones with the floor projection around them" style={{ width: '440px' }} />
        <p class="body testing-caption">Our cardboard prototype with the floor projection</p>
      </div>

      <div class="testing-column" style={{ left: '1160px' }}>
        <div class="tag testing-tag">BEFORE</div>
        <img class="testing-img testing-ba" src="slides/09/visuals-before.jpg" alt="The visuals in the survey: thin white branching lines" />
        <p class="body testing-caption">the visuals in the survey</p>
      </div>
      <div class="testing-column" style={{ left: '1510px' }}>
        <div class="tag testing-tag">AFTER</div>
        <img class="testing-img testing-ba" src="slides/09/visuals-after.jpg" alt="The visuals now: a brighter, softer network between two points" />
        <p class="body testing-caption">the visuals now</p>
      </div>

      <Footer />
    </section>
  );
}
