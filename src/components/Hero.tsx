import './HomeLayout.css';

export function Hero() {
  return (
    <section className="home-hero">
      <div className="home-hero-inner">
        <div className="home-intro">
          <p className="home-byline">LION🦁</p>
          <h1 className="home-title">Xyn&apos;s Journal</h1>
          <div className="home-tags">
            <p className="home-motto">AI赋能，以人为本</p>
            <p>海内外大模型产品深度使用者<br />具备产品洞察、国际化视野和技术实践力的复合能力者</p>
          </div>
        </div>
        <figure className="home-photo">
          <div className="home-photo-frame">
            <img src={`${import.meta.env.BASE_URL}hero-portrait.png`} width={1024} height={682}
              alt="在伦敦玛丽女王大学 Graduate Centre 前的留影" decoding="async" />
          </div>
          <figcaption className="home-photo-caption">Queen Mary University of London · Graduate Centre</figcaption>
        </figure>
      </div>
    </section>
  );
}
