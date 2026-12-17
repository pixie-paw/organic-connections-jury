// Slide 5: walk through the installation (Figma frame "Jury 15 · Design · Walk through the installation").
// Named S04b so it sorts right after slide 4 and before the UX part, without renumbering every slide after it.
// The box holds Halim's live 3D viewer of the venue. Clicking in it gives the keys to the viewer
// (W A S D, arrows, 1 to 4 for the keystones). Moving the mouse out of the box gives them back to the slides.
import SectionTag from '../components/SectionTag';
import Wordmark from '../components/Wordmark';
import './S04bWalkthrough.css';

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
      <SectionTag name="WALK THROUGH THE INSTALLATION" />

      <div class="walkthrough-box" onMouseLeave={giveKeysBack}>
        <iframe
          ref={frame}
          src={VIEWER}
          title="3D walkthrough of the installation at Kortrijk Xpo"
          allow="fullscreen; autoplay"
        />
      </div>
    </section>
  );
}
