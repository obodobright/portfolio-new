import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero hero-editorial" id="top">
      <div className="shell hero-editorial-inner">
        <div className="hero-title-row">
          <div className="hero-name-wrap">
            <p className="hero-kicker">
              Senior Full-Stack Engineer <span>·</span> Lagos, Nigeria
            </p>
            <h1 className="hero-name">
              <span>BRIGHT</span>
              <span>OBODO</span>
            </h1>
          </div>
          <div className="hero-statement">
            <p className="hero-manifesto">
              Engineering digital experiences. Building systems that matter.
            </p>
            <p className="hero-description">
              Senior Full-Stack Engineer building scalable software products, financial technology
              and intelligent digital solutions.
            </p>
            <a className="hero-work-link" href="#work">
              Explore selected work <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>
        <div className="hero-portrait-frame">
          <Image
            className="hero-portrait"
            src="/bright-obodo-portrait.png"
            alt="Bright Obodo in a dramatic black-and-white portrait"
            width={1254}
            height={1254}
            priority
            sizes="100vw"
          />
          <span className="hero-photo-caption">
            BRIGHT OBODO <span>PRODUCT ENGINEERING · SYSTEMS</span>
          </span>
        </div>
        <div className="hero-bottomline">
          <span>Product engineering</span>
          <span>System architecture</span>
          <span>FinTech · Digital products</span>
        </div>
      </div>
    </section>
  );
}
