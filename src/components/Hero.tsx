import { JournalPortrait } from './JournalPortrait';
import './JournalHome.css';

export function Hero() {
  return (
    <section className="journal-hero" aria-labelledby="journal-title">
      <div className="journal-intro">
        <h1 id="journal-title">Xyn’s <em>Journal</em></h1>
        <p className="journal-motto">AI赋能，以人为本</p>
        <p className="journal-bio">海内外大模型产品深度使用者<br />具备产品洞察、国际化视野和技术实践力的复合能力者</p>
        <p className="journal-signature">LION🦁</p>
      </div>
      <div className="journal-leaf">
        <JournalPortrait />
        <p className="journal-brush-tip">在照片上轻擦，让伦敦的颜色浮现。</p>
      </div>
    </section>
  );
}
