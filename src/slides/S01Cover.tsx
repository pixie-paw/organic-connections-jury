// Slide 1: the cover (Figma frame "Jury 01 · Cover")
import Tag from '../components/Tag';
import Wordmark from '../components/Wordmark';
import './S01Cover.css';

export default function S01Cover() {
  return (
    <section class="slide cover">
      {/* The branches drawing at the bottom right, turned like in Figma */}
      <div class="cover-branches">
        <div class="cover-branches-turn">
          <div class="cover-branches-box">
            <img src="slides/01/branches.svg" alt="" />
          </div>
        </div>
      </div>

      <Wordmark />
      <Tag left={784} top={60}>
        TEAM 18
      </Tag>

      <h1 class="cover-title">Organic Connections</h1>
      <div class="cover-line" />

      <Tag left={80} top={602} small>
        Halim Yalcinkaya
      </Tag>
      <Tag left={377} top={602} small>
        Irina Moldovan
      </Tag>
      <p class="cover-role" style={{ left: '80px' }}>
        Team Lead · UX · Code · Visual Design
      </p>
      <p class="cover-role" style={{ left: '377px' }}>
        UX · Visual Design
      </p>

      <p class="footer-text" style={{ left: '80px' }}>
        BACHELOR’S THESIS
      </p>
      <p class="footer-text" style={{ left: '377px' }}>
        2026
      </p>
    </section>
  );
}
