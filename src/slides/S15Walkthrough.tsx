// Slide 15: walk through the installation (Figma frame "Jury 15 · Design · Walk through the installation")
// The box holds Halim's live 3D viewer of the venue. Clicking in it gives the keys to the viewer
// (W A S D, arrows, 1 to 4 for the keystones). Moving the mouse out of the box gives them back to the slides.
import Footer from '../components/Footer';
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S15Walkthrough.css';

const VIEWER = 'https://abhyka.github.io/architects-work/';

export default function S15Walkthrough() {
  let frame!: HTMLIFrameElement;

  const giveKeysBack = () => {
    if (document.activeElement === frame) {
      frame.blur();
      window.focus();
    }
  };

  return (
    <section class="slide walkthrough">
      <Wordmark />
      <SectionTag name="DESIGN" />

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Walk through the installation
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />

      <div class="walkthrough-box" onMouseLeave={giveKeysBack}>
        <iframe
          ref={frame}
          src={VIEWER}
          title="3D walkthrough of the installation at Kortrijk Xpo"
          allow="fullscreen; autoplay"
          allowfullscreen
        />
      </div>

      <Footer text={false} />
    </section>
  );
}
