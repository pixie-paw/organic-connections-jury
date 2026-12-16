// Slide 4: our installation, the three zones (Figma frame "Jury 04 · Our installation")
import ZoneTag from '../components/ZoneTag';
import Footer from '../components/Footer';
import Wordmark from '../components/Wordmark';
import './S04Installation.css';

const zones = [
  {
    left: 80,
    tag: 'HALL 4',
    name: 'Main installation',
    img: 'slides/04/hall4.jpg',
    w: 515,
    h: 269.762,
    alt: '3D render of Hall 4 with the keystones and the hanging stones',
    size: '7 × 4 m',
    text: '4 keystones you touch, set in a zig-zag, hanging stones above, and a floor that reacts to your steps.',
  },
  {
    left: 680,
    tag: 'CORRIDOR',
    name: 'Transit zone',
    img: 'slides/04/corridor.jpg',
    w: 523,
    h: 268,
    alt: '3D render of the corridor with an LED branch on the wall',
    size: '39.18 × 5.7 m',
    text: 'LED branches that are programmed to carry the light to left towards Hall 4 and right to Hall 5.',
  },
  {
    left: 1280,
    tag: 'HALL 5',
    name: 'Secondary installation',
    img: 'slides/04/hall5.jpg',
    w: 449.101,
    h: 267,
    alt: '3D render of Hall 5 with three canvases on a stage',
    size: '7 × 5 m',
    text: '3 canvases and one projector that show the same visuals as in Hall 4.',
  },
];

export default function S04Installation() {
  return (
    <section class="slide installation">
      <Wordmark />

      <h2 class="slide-title" style={{ top: '190px', width: '1200px' }}>
        Organic Connections
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />
      <p class="slide-intro" style={{ top: '314px', width: '1200px' }}>
        In nature and in architecture, branches connect things that couldn’t stand on their own. We think A@W works the
        same way for the people who meet there.
      </p>

      {zones.map((z) => (
        <div class="zone" style={{ left: `${z.left}px` }}>
          <ZoneTag>{z.tag}</ZoneTag>
          <p class="zone-name">{z.name}</p>
          <img class="zone-img" src={z.img} alt={z.alt} style={{ width: `${z.w}px`, height: `${z.h}px` }} />
          <p class="zone-size">{z.size}</p>
          <p class="body zone-text">{z.text}</p>
        </div>
      ))}

      <Footer text={false} />
    </section>
  );
}
