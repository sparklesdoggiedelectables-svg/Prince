export function PrinceFurnitureAd() {
  return (
    <main className="prince-ad">
      <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
      />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@400;500&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .prince-ad {
          --ink: #382f27;
          --muted: #75695c;
          position: relative;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          min-height: 0;
          overflow: hidden;
          background: #d8cbb8;
          color: var(--ink);
          font-family: 'DM Sans', sans-serif;
          isolation: isolate;
        }
        .prince-ad, .prince-ad * { box-sizing: border-box; }
        .prince-ad__photo {
          position: absolute;
          inset: 0;
          z-index: -2;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
        }
        .prince-ad__wash {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(180deg, rgba(241,233,219,.43) 0%, rgba(241,233,219,.13) 20%, transparent 37%),
            linear-gradient(0deg, rgba(235,225,210,.90) 0%, rgba(235,225,210,.72) 12%, rgba(235,225,210,0) 35%);
        }
        .prince-ad__top {
          position: absolute;
          top: clamp(26px, 5.2vh, 45px);
          left: 0;
          width: 100%;
          padding: 0 34px;
          text-align: center;
        }
        .prince-ad__brand {
          font-size: 10px;
          line-height: 1;
          letter-spacing: .28em;
          font-weight: 600;
          white-space: nowrap;
        }
        .prince-ad__rule {
          width: 35px;
          height: 1px;
          margin: 18px auto 15px;
          background: rgba(56,47,39,.52);
        }
        .prince-ad__eyebrow {
          margin: 0 0 9px;
          color: #62574b;
          font-size: 8px;
          font-weight: 500;
          letter-spacing: .21em;
          line-height: 1.5;
          text-transform: uppercase;
        }
        .prince-ad__headline {
          max-width: 420px;
          margin: 0 auto;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(32px, 6.3vw, 43px);
          font-weight: 400;
          letter-spacing: -.045em;
          line-height: 1.04;
          text-wrap: balance;
        }
        .prince-ad__footer {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          display: flex;
          align-items: flex-start;
          justify-content: flex-start;
          gap: 10px;
          padding: 36px 34px 29px;
        }
        .prince-ad__collection {
          margin: 0 0 8px;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 18px;
          font-weight: 400;
          letter-spacing: -.025em;
          line-height: 1.2;
        }
        .prince-ad__details {
          margin: 0;
          color: var(--muted);
          font-size: 8px;
          letter-spacing: .13em;
          line-height: 1.7;
          text-transform: uppercase;
        }
        .prince-ad__action {
          display: flex;
          flex-direction: row;
          align-items: baseline;
          gap: 13px;
          flex: 0 0 auto;
          padding-bottom: 2px;
          text-align: left;
        }
        .prince-ad__cta {
          color: var(--ink);
          font-size: 8px;
          font-weight: 600;
          letter-spacing: .14em;
          line-height: 1.5;
          text-decoration: none;
          white-space: nowrap;
        }
        .prince-ad__cta::after {
          display: block;
          width: 100%;
          height: 1px;
          margin-top: 5px;
          background: rgba(56,47,39,.58);
          content: '';
        }
        .prince-ad__url {
          margin: 0;
          color: var(--muted);
          font-size: 8px;
          letter-spacing: .09em;
          white-space: nowrap;
        }
        @media (max-width: 480px) {
          .prince-ad__top { padding: 0 20px; top: 28px; }
          .prince-ad__brand { font-size: 8px; letter-spacing: .22em; }
          .prince-ad__headline { max-width: 330px; font-size: clamp(30px, 8vw, 38px); }
          .prince-ad__footer { padding: 30px 20px 23px; gap: 8px; }
          .prince-ad__action { gap: 10px; }
          .prince-ad__collection { max-width: 205px; font-size: 16px; }
          .prince-ad__details, .prince-ad__cta, .prince-ad__url { font-size: 7px; }
        }
      `}</style>
      <img
        className="prince-ad__photo"
        src="/__mockup/images/prince-furniture.jpg"
        alt="A cream poodle on an ivory bouclé chaise beside a walnut and marble dining console in a sunlit villa salon"
      />
      <div className="prince-ad__wash" aria-hidden="true" />
      <header className="prince-ad__top">
        <div className="prince-ad__brand">PRINCE DOGGIE DECOR</div>
        <div className="prince-ad__rule" />
        <p className="prince-ad__eyebrow">Furniture, made for a life well lived</p>
        <h1 className="prince-ad__headline">A finer kind<br />of belonging.</h1>
      </header>
      <footer className="prince-ad__footer">
        <div>
          <p className="prince-ad__collection">Bouclé Chaise &amp;<br />Marble Dining Suite</p>
          <div className="prince-ad__action">
            <a className="prince-ad__cta" href="https://princedoggiedecor.com">VIEW THE ATELIER COLLECTION</a>
            <p className="prince-ad__url">princedoggiedecor.com</p>
          </div>
          <p className="prince-ad__details">The Atelier Collection&nbsp; · &nbsp;Bespoke by hand</p>
        </div>
      </footer>
    </main>
  );
}
