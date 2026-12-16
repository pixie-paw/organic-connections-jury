// Slide 2: the client (Figma frame "Jury 02 · The client")
import Footer from '../components/Footer';
import Wordmark from '../components/Wordmark';
import './S02Client.css';

const facts = [
  { left: 770, big: '29 & 30 April 2027', size: 40, text: 'Kortrijk Xpo, the edition we designed for' },
  { left: 1140, big: '6,000', size: 64, text: 'professional visitors over two days' },
  { left: 1510, big: '100%', size: 64, text: 'of the products are first approved by a committee of architects' },
];

export default function S02Client() {
  return (
    <section class="slide client">
      <Wordmark />

      <h2 class="client-name">
        ARCHITECT
        <br />
        @WORK
      </h2>
      <div class="rule" style={{ left: '80px', top: '440px', width: '520px' }} />
      <p class="body client-intro">
        Curated contact days for architects, interior architects and other specifiers, built around innovation.
      </p>

      <img class="photo" src="slides/02/fair-hall.jpg" alt="The fair hall from above, with the stands between black curtains" style={{ left: '770px', top: '150px', width: '520px', height: '440px' }} />
      <img class="photo" src="slides/02/editions.jpg" alt="ARCHITECT@WORK poster with the countries of all editions" style={{ left: '1310px', top: '150px', width: '540px', height: '302px' }} />
      <img class="photo" src="slides/02/fair-lounge.jpg" alt="Visitors talking at a table in the fair lounge" style={{ left: '1310px', top: '472px', width: '540px', height: '118px' }} />
      <p class="caption" style={{ left: '1597px', top: '600px' }}>
        Images: ARCHITECT@WORK brief
      </p>

      {facts.map((f) => (
        <div class="card client-fact" style={{ left: `${f.left}px` }}>
          <p class="client-fact-big" style={{ 'font-size': `${f.size}px` }}>
            {f.big}
          </p>
          <p class="body client-fact-text">{f.text}</p>
        </div>
      ))}

      <Footer />
    </section>
  );
}
