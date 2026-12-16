// Slide 20: thank you (Figma frame "Jury 20 · Thank you")
// Uses the same branches drawing as the cover, turned the same way.
import { For } from 'solid-js';
import Footer from '../components/Footer';
import Wordmark from '../components/Wordmark';
import './S01Cover.css';
import './S20ThankYou.css';

const people = [
  {
    name: 'Halim Yalcinkaya',
    photo: 'halim',
    email: 'Halim.YALCINKAYA@student.howest.be',
    linkedin: 'linkedin.com/in/abdulhalimyalcinkaya',
    portfolio: 'halim-yalcinkaya.be',
  },
  {
    name: 'Irina Moldovan',
    photo: 'irina',
    email: 'Irina.MOLDOVAN@student.howest.be',
    linkedin: 'linkedin.com/in/irina-maria-moldovan',
    portfolio: 'irinamoldovan.be',
  },
];

export default function S20ThankYou() {
  return (
    <section class="slide thanks">
      <Wordmark />

      <div class="cover-branches">
        <div class="cover-branches-turn">
          <div class="cover-branches-box">
            <img src="slides/01/branches.svg" alt="" />
          </div>
        </div>
      </div>

      <h2 class="slide-title" style={{ top: '190px', width: '1500px' }}>
        Thank you
      </h2>
      <div class="rule" style={{ left: '80px', top: '290px', width: '520px' }} />

      <For each={people}>
        {(p, i) => (
          <div class="card thanks-card" style={{ left: `${80 + i() * 920}px` }}>
            <div class="thanks-info">
              <div class="thanks-header">
                <img class="thanks-photo" src={`slides/20/${p.photo}.jpg`} alt={`Photo of ${p.name}`} />
                <div class="thanks-who">
                  <p class="thanks-name">{p.name}</p>
                  <p class="thanks-role">Digital designer &amp; developer</p>
                </div>
              </div>
              <div class="thanks-field">
                <p class="thanks-label">EMAIL</p>
                <a href={`mailto:${p.email}`}>{p.email}</a>
              </div>
              <div class="thanks-field">
                <p class="thanks-label">LINKEDIN</p>
                <a href={`https://www.${p.linkedin}/`} target="_blank" rel="noreferrer">
                  {p.linkedin}
                </a>
              </div>
              <div class="thanks-field">
                <p class="thanks-label">PORTFOLIO</p>
                <a href={`https://${p.portfolio}/`} target="_blank" rel="noreferrer">
                  {p.portfolio}
                </a>
              </div>
            </div>
            <div class="thanks-qr">
              <img src={`slides/20/qr-${p.photo}.png`} alt={`QR code to the LinkedIn of ${p.name}`} />
              <p>Scan for LinkedIn</p>
            </div>
          </div>
        )}
      </For>

      <Footer />
    </section>
  );
}
