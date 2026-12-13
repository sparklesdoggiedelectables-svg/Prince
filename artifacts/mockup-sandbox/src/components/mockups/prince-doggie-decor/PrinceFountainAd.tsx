export function PrinceFountainAd() {
  return (
    <main className="prince-ad h-screen w-full overflow-hidden">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Italiana&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .prince-ad {
          --ink: #46392d;
          --gold: #9b7850;
          --paper: #f5efe4;
          position: relative;
          isolation: isolate;
          color: var(--ink);
          background: #cdb99e;
          font-family: "DM Sans", sans-serif;
          min-height: 100dvh;
        }
        .prince-ad *, .prince-ad *::before, .prince-ad *::after { box-sizing: border-box; }
        .prince-ad .hero-photo {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 49%;
        }
        .prince-ad .top-wash {
          position: absolute;
          inset: 0 0 auto;
          height: 21%;
          z-index: -1;
          background: linear-gradient(180deg, rgba(236,225,207,.42), rgba(236,225,207,0));
        }
        .prince-ad .bottom-wash {
          position: absolute;
          inset: auto 0 0;
          height: 18%;
          z-index: -1;
          background: linear-gradient(0deg, rgba(52,39,27,.66), rgba(52,39,27,0));
        }
        .prince-ad .masthead {
          position: absolute;
          top: clamp(22px, 4.1vh, 34px);
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 52px);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          white-space: nowrap;
        }
        .prince-ad .masthead::before, .prince-ad .masthead::after {
          content: "";
          width: clamp(24px, 7vw, 52px);
          height: 1px;
          background: rgba(99,75,49,.55);
        }
        .prince-ad .wordmark {
          font-size: clamp(9px, 1.65vw, 11px);
          font-weight: 600;
          letter-spacing: .27em;
          color: #524333;
        }
        .prince-ad .edition {
          position: absolute;
          top: clamp(53px, 8.5vh, 70px);
          left: 50%;
          transform: translateX(-50%);
          color: rgba(73,58,43,.68);
          font-size: 8px;
          letter-spacing: .2em;
          white-space: nowrap;
        }
        .prince-ad .headline {
          position: absolute;
          top: 17.2%;
          right: 7.3%;
          width: 40%;
          text-align: center;
          animation: prince-arrive .8s ease-out both;
        }
        .prince-ad .eyebrow {
          margin: 0 0 13px;
          color: #806443;
          font-size: 8px;
          font-weight: 500;
          letter-spacing: .24em;
          text-transform: uppercase;
        }
        .prince-ad .headline h1 {
          margin: 0;
          font-family: "Italiana", Georgia, serif;
          font-size: clamp(33px, 6.4vw, 47px);
          font-weight: 400;
          line-height: .98;
          letter-spacing: -.045em;
          color: #554331;
        }
        .prince-ad .headline h1 span { display: block; font-style: italic; }
        .prince-ad .fine-rule {
          width: 37px;
          height: 1px;
          margin: 17px auto 12px;
          background: var(--gold);
        }
        .prince-ad .subline {
          margin: 0;
          color: rgba(75,59,43,.83);
          font-family: "Italiana", Georgia, serif;
          font-size: 13px;
          letter-spacing: .015em;
        }
        .prince-ad .footer {
          position: absolute;
          right: auto;
          bottom: 3.2%;
          left: 7.3%;
          width: 42%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          color: var(--paper);
          animation: prince-arrive .8s .15s ease-out both;
        }
        .prince-ad .material {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .prince-ad .material-label {
          font-size: 7px;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: rgba(249,240,224,.72);
        }
        .prince-ad .material-name {
          font-family: "Italiana", Georgia, serif;
          font-size: clamp(15px, 2.8vw, 18px);
          line-height: 1;
          letter-spacing: .01em;
        }
        .prince-ad .cta {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 5px;
          color: var(--paper);
          text-decoration: none;
          text-align: left;
        }
        .prince-ad .cta-label {
          padding-bottom: 5px;
          border-bottom: 1px solid rgba(244,231,209,.72);
          font-size: 8px;
          font-weight: 500;
          letter-spacing: .19em;
          transition: opacity .2s ease;
        }
        .prince-ad .cta:hover .cta-label { opacity: .72; }
        .prince-ad .url {
          color: rgba(249,240,224,.76);
          font-size: 7px;
          letter-spacing: .13em;
        }
        @keyframes prince-arrive {
          from { opacity: 0; transform: translateY(9px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 480px) {
          .prince-ad .masthead { width: calc(100% - 30px); }
          .prince-ad .headline { top: 18%; right: 4.5%; width: 43%; }
          .prince-ad .headline h1 { font-size: clamp(29px, 8vw, 37px); }
          .prince-ad .footer { left: 5%; bottom: 3.2%; width: 46%; }
          .prince-ad .material-label { font-size: 6px; }
          .prince-ad .cta-label { font-size: 7px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .prince-ad .headline, .prince-ad .footer { animation: none; }
          .prince-ad .cta-label { transition: none; }
        }
      `}</style>
      <img
        className="hero-photo"
        src="/__mockup/images/prince-fountain.jpg"
        alt="Cream poodle beside a sculptural Roman travertine fountain with a brushed brass spout"
      />
      <div className="top-wash" />
      <div className="bottom-wash" />
      <header className="masthead">
        <span className="wordmark">PRINCE DOGGIE DECOR</span>
      </header>
      <div className="edition">THE ART OF LIVING WELL, TOGETHER</div>
      <section className="headline" aria-label="Versailles Travertine Fountain">
        <p className="eyebrow">A quieter kind of grandeur</p>
        <h1>
          The art of
          <span>everyday ritual.</span>
        </h1>
        <div className="fine-rule" />
        <p className="subline">The Versailles Travertine Fountain</p>
      </section>
      <footer className="footer">
        <div className="material">
          <span className="material-label">A study in natural stone</span>
          <span className="material-name">Roman Travertine &amp; Brushed Brass</span>
        </div>
        <a className="cta" href="https://princedoggiedecor.com">
          <span className="cta-label">DISCOVER THE COLLECTION</span>
          <span className="url">PRINCEDOGGIEDECOR.COM</span>
        </a>
      </footer>
    </main>
  );
}
