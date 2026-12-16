// Slide 3: the brief (Figma frame "Jury 03 · The brief")
import Footer from '../components/Footer';
import Wordmark from '../components/Wordmark';
import './S03Brief.css';

const cards = [
  { n: 1, left: 770, top: 260, title: 'Two walls, 90 m apart', text: 'Max 7 × 3 m each, one in each hall.' },
  { n: 2, left: 1325, top: 260, title: 'Go beyond decoration', text: 'Surprise visitors and connect them to each other.' },
  { n: 3, left: 770, top: 620, title: 'Concept first', text: 'Technology is the tool, not the goal.' },
  { n: 4, left: 1325, top: 620, title: 'Live for two days', text: 'It has to keep working during all opening hours.' },
];

export default function S03Brief() {
  return (
    <section class="slide brief">
      <Wordmark />

      <h2 class="slide-title" style={{ top: '260px' }}>
        The brief
      </h2>
      <div class="rule" style={{ left: '80px', top: '360px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '384px' }}>
        A@W asked us for a “next-level arrival experience” for their Kortrijk edition in 2027.
      </p>

      {/* The vertical line between the title and the cards */}
      <div class="brief-divider" />

      {cards.map((c) => (
        <>
          <div class="brief-card" style={{ left: `${c.left}px`, top: `${c.top}px` }}>
            <p class="brief-card-title">{c.title}</p>
            <p class="brief-card-text">{c.text}</p>
          </div>
          <div class="step" style={{ left: `${c.left}px`, top: `${c.top - 23}px` }}>
            {c.n}
          </div>
        </>
      ))}

      <Footer />
    </section>
  );
}
