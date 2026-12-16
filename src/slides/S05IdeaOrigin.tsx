// Slide 5: where the idea came from (Figma frame "Jury 05 · UX · Where the idea came from")
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Tag from '../components/Tag';
import Wordmark from '../components/Wordmark';
import './S05IdeaOrigin.css';

const mycelium = [
  { src: 'mycelium-log.jpg', left: 1340, top: 150, alt: 'Mycelium under a log' },
  { src: 'mycelium-ground.jpg', left: 1600, top: 150, alt: 'Mycelium in the ground' },
  { src: 'hyphae.jpg', left: 1340, top: 379, alt: 'Hyphae under a microscope' },
  { src: 'mycelium-forest.jpg', left: 1600, top: 379, alt: 'Mycelium on the forest floor' },
];

const architecture = [
  { src: 'sagrada-familia.jpg', left: 720, alt: 'The tree-like columns of the Sagrada Família' },
  { src: 'tree-columns-station.jpg', left: 1005, alt: 'A station hall with tree-shaped columns' },
  { src: 'gare-do-oriente.jpg', left: 1290, alt: 'The branching roof of Gare do Oriente' },
  { src: 'metropol-parasol.jpg', left: 1575, alt: 'Metropol Parasol in Seville' },
];

export default function S05IdeaOrigin() {
  return (
    <section class="slide idea">
      <Wordmark />
      <SectionTag name="UX" />

      <h2 class="slide-title" style={{ top: '190px', width: '560px', '--title-lines': 2 }}>
        Where the idea came from
      </h2>
      <div class="rule" style={{ left: '80px', top: '370px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '394px', width: '600px' }}>
        We started by looking for what all A@W visitors have in common.
      </p>

      <div class="idea-flow">
        <div class="idea-step">
          <p class="idea-step-title">1&nbsp;&nbsp;Who visits</p>
          <p class="body idea-step-text">
            Architects, interior architects, designers, engineers, urban planners, developers and students
          </p>
        </div>
        <div class="idea-step">
          <p class="idea-step-title">2&nbsp;&nbsp;What they share</p>
          <p class="body idea-step-text">Nature, networks and technology</p>
        </div>
      </div>

      <img class="photo idea-brainstorm" src="slides/05/brainstorm.jpg" alt="Our brainstorm on paper: what connects A@W practitioners?" />
      {mycelium.map((m) => (
        <img class="photo" src={`slides/05/${m.src}`} alt={m.alt} style={{ left: `${m.left}px`, top: `${m.top}px`, width: '250px', height: '219px' }} />
      ))}
      {architecture.map((a) => (
        <img class="photo" src={`slides/05/${a.src}`} alt={a.alt} style={{ left: `${a.left}px`, top: '628px', width: '275px', height: '290px' }} />
      ))}

      <Tag left={732} top={162}>OUR BRAINSTORM</Tag>
      <Tag left={1352} top={162}>MYCELIUM</Tag>
      <Tag left={732} top={640}>BRANCHING IN ARCHITECTURE</Tag>

      <p class="caption idea-credits">
        Architecture photos: Sagrada Família (oficial), CatalpaSpirit, Renata Martins and Erwin Müller, via Wikimedia
        Commons. Mycelium photos from our research board.
      </p>

      <Footer />
    </section>
  );
}
