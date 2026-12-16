// Slide 11: the psychology of shapes (Figma frame "Jury 11 · Design · The psychology of shapes")
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S11Shapes.css';

export default function S11Shapes() {
  return (
    <section class="slide shapes">
      <Wordmark />
      <SectionTag name="DESIGN" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        The psychology of shapes
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1700px', 'line-height': '40px' }}>
        As we learned in Experience Design, shapes influence how people feel in a space.
      </p>

      <div class="shapes-row">
        <div class="shapes-card">
          <img class="shapes-photo" src="slides/11/curves-pebbles.jpg" alt="Smooth, rounded pebbles" />
          <p class="shapes-name">Curves</p>
          <p class="body shapes-text">
            Feel inviting, and are linked to brain areas for reward and pleasure. They feel comfortable, approachable and
            safe.
          </p>
        </div>
        <div class="shapes-card">
          <img class="shapes-photo" src="slides/11/sharp-cactus-spines.jpg" alt="Sharp cactus spines seen from above" />
          <p class="shapes-name">Sharp edges</p>
          <p class="body shapes-text">Remind us of claws and teeth, and trigger alertness and even stress.</p>
        </div>
      </div>

      <div class="shapes-keystone">
        <img src="slides/11/keystone.jpg" alt="Close-up render of one of our keystones, a soft rounded stone with a wavy texture" />
        <p class="body shapes-caption">One of our keystones</p>
      </div>

      <div class="shapes-did">
        <p class="shapes-did-title">What we did</p>
        <p class="body shapes-did-text">
          Rounded, waist-high keystones with organic forms, so visitors feel welcome and free to explore.
        </p>
      </div>

      <p class="caption shapes-sources">
        Sources: SOGA Design Studio. (2025, May 22). The geometry of emotions: Why certain shapes make you feel
        calm.&nbsp;&nbsp; van der Merwe, C. (2023, October 6). How shapes impact our behaviour. COOOP.
      </p>

      <Footer text={false} />
    </section>
  );
}
