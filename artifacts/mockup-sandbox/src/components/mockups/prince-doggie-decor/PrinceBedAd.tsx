import React from "react";

export function PrinceBedAd() {
  return (
    <main className="prince-ad h-screen w-full overflow-hidden" aria-label="Prince Doggie Decor editorial advertisement">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Manrope:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <img className="prince-ad__photo" src="/__mockup/images/prince-bed.jpg" alt="Cream poodle resting on an emerald velvet heirloom bed in a candlelit salon" />
      <div className="prince-ad__wash" />
      <header className="prince-ad__masthead">
        <span className="prince-ad__crest" aria-hidden="true">P</span>
        <div className="prince-ad__brand">PRINCE DOGGIE DECOR</div>
        <div className="prince-ad__edition">A HOUSE OF CANINE HEIRLOOMS<br />EST. MMXII</div>
      </header>

      <section className="prince-ad__copy" aria-label="The Sovereign Velvet Bed">
        <p className="prince-ad__eyebrow"><span /> THE WINTER COLLECTION <span /></p>
        <h1>For the<br /><em>rightful</em><br />heir.</h1>
        <p className="prince-ad__piece">THE SOVEREIGN<br />VELVET BED</p>
      </section>

      <aside className="prince-ad__craft">
        <span className="prince-ad__rule" />
        <p>ITALIAN SILK VELVET<br /><span>&amp;</span> HAND-CARVED WALNUT</p>
      </aside>

      <footer className="prince-ad__footer">
        <span className="prince-ad__footer-note">A throne, in all but name.</span>
        <span className="prince-ad__cta">EXPLORE HEIRLOOM BEDS <b>↗</b></span>
        <span className="prince-ad__url">PRINCEDOGGIEDECOR.COM</span>
      </footer>
      <style>{`
        .prince-ad {
          --gold: #d8b777;
          --cream: #f1e9d9;
          position: relative;
          isolation: isolate;
          background: #20180f;
          color: var(--cream);
          font-family: "Manrope", sans-serif;
          min-height: 100dvh;
        }
        .prince-ad * { box-sizing: border-box; }
        .prince-ad__photo {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; object-position: center 51%; z-index: -2;
          animation: prince-arrive 1.2s ease-out both;
        }
        .prince-ad__wash {
          position: absolute; inset: 0; z-index: -1; pointer-events: none;
          background:
            linear-gradient(180deg, rgba(15,12,8,.69) 0%, rgba(15,12,8,.15) 20%, transparent 39%, transparent 66%, rgba(15,12,8,.26) 78%, rgba(15,12,8,.88) 100%),
            linear-gradient(90deg, rgba(13,12,8,.69) 0%, rgba(17,14,9,.49) 27%, rgba(17,14,9,.03) 59%, rgba(15,12,8,.06) 100%);
        }
        .prince-ad__masthead {
          position: absolute; left: 7.2%; right: 7.2%; top: 5.1%;
          display: flex; align-items: center; gap: 12px;
          color: var(--gold); animation: prince-rise .8s .08s both;
        }
        .prince-ad__crest {
          width: 31px; height: 31px; border: 1px solid rgba(216,183,119,.75);
          border-radius: 50%; display: grid; place-items: center;
          font: 500 21px/1 "Cormorant Garamond", serif; font-style: italic;
        }
        .prince-ad__brand { letter-spacing: .22em; font-size: 9px; font-weight: 600; white-space: nowrap; }
        .prince-ad__edition {
          margin-left: auto; text-align: right; font-size: 7px; line-height: 1.7;
          letter-spacing: .18em; opacity: .82;
        }
        .prince-ad__copy {
          position: absolute; left: 8.2%; top: 23%;
          width: 34%; max-width: 210px;
          animation: prince-rise .9s .18s both;
        }
        .prince-ad__eyebrow {
          display: flex; align-items: center; gap: 8px; margin: 0 0 11px;
          color: var(--gold); font-size: 7px; letter-spacing: .22em; white-space: nowrap;
        }
        .prince-ad__eyebrow span { width: 14px; height: 1px; background: var(--gold); opacity: .7; }
        .prince-ad h1 {
          margin: 0; color: #f4ecdd; font: 400 clamp(47px, 10vw, 65px)/.81 "Cormorant Garamond", serif;
          letter-spacing: -.045em; text-shadow: 0 2px 20px rgba(0,0,0,.27);
        }
        .prince-ad h1 em { color: #d8b777; font-weight: 400; }
        .prince-ad__piece {
          margin: 17px 0 0; padding-top: 10px; border-top: 1px solid rgba(216,183,119,.5);
          color: #f1e9d9; font-size: 8px; line-height: 1.65; letter-spacing: .21em;
        }
        .prince-ad__craft {
          position: absolute; right: 7.3%; top: 16.4%; text-align: right;
          display: flex; align-items: center; gap: 9px;
          animation: prince-rise .9s .35s both;
        }
        .prince-ad__craft p { margin: 0; color: #f4ead5; font-size: 7px; line-height: 1.8; letter-spacing: .19em; }
        .prince-ad__craft p span { color: var(--gold); font-family: "Cormorant Garamond", serif; font-size: 12px; }
        .prince-ad__rule { display: block; width: 22px; height: 1px; background: var(--gold); }
        .prince-ad__footer {
          position: absolute; left: 7.2%; right: 7.2%; bottom: 5.6%;
          display: flex; flex-direction: column; align-items: center;
          color: var(--cream); animation: prince-rise .9s .42s both;
        }
        .prince-ad__footer-note {
          color: rgba(241,233,217,.8); font: italic 15px/1 "Cormorant Garamond", serif;
          margin-bottom: 11px;
        }
        .prince-ad__cta {
          min-width: 220px; padding: 12px 17px 11px; border: 1px solid rgba(216,183,119,.78);
          color: var(--gold); text-align: center; font-size: 8px; font-weight: 600;
          letter-spacing: .2em; white-space: nowrap;
        }
        .prince-ad__cta b { margin-left: 9px; font-size: 12px; font-weight: 400; }
        .prince-ad__url { margin-top: 10px; color: rgba(241,233,217,.75); font-size: 6px; letter-spacing: .25em; }
        @keyframes prince-rise { from { opacity: 0; transform: translateY(9px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes prince-arrive { from { opacity: .75; transform: scale(1.025); } to { opacity: 1; transform: scale(1); } }
        @media (min-width: 700px) {
          .prince-ad__photo { object-position: center 50%; }
          .prince-ad__copy { top: 22%; }
        }
        @media (max-width: 390px) {
          .prince-ad__masthead { left: 6%; right: 6%; }
          .prince-ad__brand { font-size: 8px; letter-spacing: .16em; }
          .prince-ad__edition { font-size: 6px; }
          .prince-ad__copy { left: 7%; top: 24%; }
          .prince-ad__craft { right: 6%; bottom: 23%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .prince-ad__photo, .prince-ad__masthead, .prince-ad__copy, .prince-ad__craft, .prince-ad__footer { animation: none; }
        }
      `}</style>
    </main>
  );
}
