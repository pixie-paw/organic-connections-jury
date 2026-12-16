// Slide 18: how the installation can grow (Figma frame "Jury 18 · How the installation can grow")
// Three small top views, drawn in code: a main canvas area (4 keystones + 1 projector),
// the interaction zone in front of it and the visitor flow arrow.
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S18Scaling.css';

const AREA_W = 188;
const AREA_H = 118;
// Keystone positions inside an area, as in Figma (zig-zag)
const stones = [
  [32.48, 18.96],
  [135.88, 35.48],
  [36.24, 80.32],
  [141.52, 94.48],
];

const at = (x: number, y: number) => ({ left: `${x}px`, top: `${y}px` });

function CanvasArea(props: { x: number; y: number }) {
  return (
    <div class="grow-area" style={at(props.x, props.y)}>
      <For each={stones}>{([sx, sy]) => <span class="grow-stone" style={at(sx, sy)} />}</For>
      <svg class="grow-projector" width="12" height="9" viewBox="0 0 12 9" aria-hidden="true">
        <path d="M0.8 2.25H11.2L6 9Z" fill="#b8bdbf" />
      </svg>
      <span class="grow-projector-label">projector</span>
    </div>
  );
}

function Zone(props: { x: number; y: number }) {
  return (
    <div class="grow-zone" style={at(props.x, props.y)}>
      interaction zone
    </div>
  );
}

// x = the middle of the arrow, y = the top of the arrow head
function Flow(props: { x: number; y: number }) {
  return (
    <div class="grow-flow" style={at(props.x - 6, props.y)}>
      <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true">
        <path d="M6 0L11.2 7.5H0.8Z" fill="#4d9ee6" />
      </svg>
      <span class="grow-flow-line" />
      <span class="grow-flow-label">visitor flow</span>
    </div>
  );
}

const steps = [
  {
    x: 80,
    title: 'The minimum area',
    text: '7 × 4 m with 4 keystones and 1 projector, and the interaction zone in front.',
  },
  {
    x: 680,
    title: 'Growing in depth',
    text: 'Each new area adds 4 keystones and 1 projector. The interaction zone is always the first thing a visitor interacts with.',
  },
  {
    x: 1280,
    title: 'Growing in width',
    text: 'Each new area adds 4 keystones, 1 projector and its own interaction zone.',
  },
];

export default function S18Scaling() {
  return (
    <section class="slide scaling">
      <Wordmark />
      <SectionTag name="BUDGET" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        How the installation can grow
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1700px', 'line-height': '40px' }}>
        A@W runs in more than 30 countries, each with a different hall and budget. So, we designed the smallest area
        that can work, and this budget plan shows how it can grow by a few rules.
      </p>

      <For each={steps}>
        {(s, i) => (
          <>
            <p class="grow-num" style={at(s.x, 428)}>
              {String(i() + 1).padStart(2, '0')}
            </p>
            <p class="grow-title" style={at(s.x + 70, 430)}>
              {s.title}
            </p>
            <p class="body grow-text" style={at(s.x, 484)}>
              {s.text}
            </p>
          </>
        )}
      </For>

      {/* 01 minimum area */}
      <CanvasArea x={266} y={588} />
      <Zone x={266} y={588 + AREA_H} />
      <Flow x={266 + AREA_W / 2} y={826} />

      {/* 02 growing in depth */}
      <CanvasArea x={866} y={588} />
      <CanvasArea x={866} y={588 + AREA_H} />
      <Zone x={866} y={588 + AREA_H * 2} />
      <Flow x={866 + AREA_W / 2} y={944} />

      {/* 03 growing in width */}
      <CanvasArea x={1372} y={588} />
      <CanvasArea x={1372 + AREA_W} y={588} />
      <Zone x={1372} y={588 + AREA_H} />
      <Zone x={1372 + AREA_W} y={588 + AREA_H} />
      <Flow x={1372 + AREA_W} y={826} />

      <Footer />
    </section>
  );
}
