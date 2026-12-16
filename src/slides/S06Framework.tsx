// Slide 6: what our framework is based on, three papers drawn as small charts
// (Figma frame "Jury 06 (visual) · UX · The framework")
import { For } from 'solid-js';
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Tag from '../components/Tag';
import Wordmark from '../components/Wordmark';
import './S06Framework.css';

// Audience Funnel bars: width out of 496 px, as in Figma
const funnel = [
  { label: 'Passing by', value: '660', w: 496, color: 'var(--blue)' },
  { label: 'Looking', value: '~645', w: 485, color: 'var(--blue)' },
  { label: 'Started interacting', value: '218', w: 164, color: '#f07a7a' },
  { label: 'Direct interaction', value: '207', w: 156, color: 'var(--blue)' },
  { label: 'Multiple interaction', value: '144', w: 108, color: 'var(--blue)' },
];

const honeypot = ['Passer-by', 'Bystander', 'Audience member', 'Participant', 'Actor'];

// Testers who touched a stone without being told: true = yes
const rounds = [
  [true, true, true, true, false],
  [true, true, true, true, true],
  [true, true, true, true, true],
];

function Paper(props: { left: number; title: string; source: string; children: any; finding: string; took: string }) {
  return (
    <div class="paper" style={{ left: `${props.left}px` }}>
      <div class="paper-head">
        <p class="paper-title">{props.title}</p>
        <p class="body paper-source">{props.source}</p>
      </div>
      {props.children}
      <p class="paper-finding">{props.finding}</p>
      <div class="paper-took">
        <p class="paper-took-label">WHAT WE TOOK FROM IT</p>
        <p class="body paper-took-text">{props.took}</p>
      </div>
    </div>
  );
}

export default function S06Framework() {
  return (
    <section class="slide framework">
      <Wordmark />
      <div class="tag" style={{ right: '160px', top: '66px' }}>
        HALL 4 · MAIN INSTALLATION
      </div>
      <SectionTag name="UX" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        What our framework is based on
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />

      <Paper
        left={80}
        title="Audience Funnel"
        source="Michelis & Müller, 2011 · 660 people in Berlin"
        finding="Two thirds looked and walked on. Most of those who made the first move kept going."
        took="The floor reacts first, so people notice early that the installation responds to them."
      >
        <div class="funnel">
          <For each={funnel}>
            {(row) => (
              <div class="funnel-row">
                <div class="funnel-text">
                  <span class="funnel-label">{row.label}</span>
                  <span class="funnel-value">{row.value}</span>
                </div>
                <div class="funnel-track">
                  <div class="funnel-bar" style={{ width: `${row.w}px`, background: row.color }} />
                </div>
              </div>
            )}
          </For>
        </div>
      </Paper>

      <Paper
        left={680}
        title="Honeypot Model"
        source="Wouters et al., 2016 · 1,159 people in Melbourne"
        finding="People watch first, then join in. Others decide who stays and who leaves."
        took="Together with the Audience Funnel, it gives us a “how many + why” framework to follow."
      >
        <div class="honeypot">
          <div class="honeypot-line" />
          <For each={honeypot}>
            {(name, i) => (
              <div class="honeypot-step" style={{ left: `${49.6 + i() * 99.2}px` }}>
                <div class="honeypot-dot" style={{ background: i() < 3 ? 'var(--blue)' : '#f07a7a' }}>
                  {i() + 1}
                </div>
                <p class="honeypot-name">{name}</p>
              </div>
            )}
          </For>
          <div class="honeypot-box" style={{ left: '0px' }}>
            <p class="honeypot-box-label">Audience Funnel</p>
            <p class="honeypot-box-word">how many</p>
          </div>
          <p class="honeypot-plus">+</p>
          <div class="honeypot-box" style={{ left: '268px' }}>
            <p class="honeypot-box-label">Honeypot Model</p>
            <p class="honeypot-box-word">why</p>
          </div>
        </div>
      </Paper>

      <Paper
        left={1280}
        title="Designing the Spectator Experience"
        source="Reeves et al., 2005 · framework paper"
        finding="When both the action and the effect are visible, people learn just by watching."
        took="A hand on a stone makes the installation react right away across the floor, so everyone around sees it."
      >
        <div class="spectator">
          <p class="spectator-axis" style={{ left: '86px', top: '0px' }}>Effect hidden</p>
          <p class="spectator-axis" style={{ left: '295px', top: '0px' }}>Effect visible</p>
          <p class="spectator-axis" style={{ left: '0px', top: '57px' }}>
            Action
            <br />
            hidden
          </p>
          <p class="spectator-axis" style={{ left: '0px', top: '161px' }}>
            Action
            <br />
            visible
          </p>
          <div class="spectator-cell" style={{ left: '86px', top: '28px' }}>Secretive</div>
          <div class="spectator-cell" style={{ left: '295px', top: '28px' }}>Magical</div>
          <div class="spectator-cell" style={{ left: '86px', top: '132px' }}>Suspenseful</div>
          <div class="spectator-cell" style={{ left: '295px', top: '132px', background: '#824545' }}>Expressive</div>
          <div class="spectator-ours">OUR KEYSTONES</div>
        </div>
      </Paper>

      <div class="tests">
        <Tag left={0} top={0}>
          <span style={{ 'font-size': '22px' }}>OUR TESTS CONFIRMED IT</span>
        </Tag>
        <For each={rounds}>
          {(dots, r) => (
            <div class="tests-round">
              <span class="tests-round-name">Round {r() + 1}</span>
              <span class="tests-gap" />
              <For each={dots}>{(yes) => <span class="tests-dot" classList={{ no: !yes }} />}</For>
            </div>
          )}
        </For>
        <p class="body tests-text">testers who touched a stone without being told</p>
      </div>

      <Footer text={false} />
    </section>
  );
}
