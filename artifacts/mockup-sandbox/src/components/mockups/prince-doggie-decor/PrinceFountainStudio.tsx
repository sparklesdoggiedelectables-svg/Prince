import { useState } from "react";

type DetailTab = "Stone" | "Flow" | "Care";

export function PrinceFountainStudio() {
  const [tab, setTab] = useState<DetailTab>("Stone");
  const [finish, setFinish] = useState("Ivory");
  const [saved, setSaved] = useState(false);
  const [sampleRequested, setSampleRequested] = useState(false);

  const details: Record<DetailTab, { title: string; copy: string; note: string }> = {
    Stone: {
      title: "A living surface.",
      copy: "Each basin is carved from Roman travertine, selected for its quiet tonal movement and open, tactile grain.",
      note: "No two stones are alike",
    },
    Flow: {
      title: "A softer sound.",
      copy: "A low, recirculating stream keeps fresh water in gentle motion. Tuned to be heard nearby, never across the room.",
      note: "Whisper-quiet circulation",
    },
    Care: {
      title: "Made for daily life.",
      copy: "The removable basin lifts free for a simple rinse. A discreet brass spout and considered edges make upkeep easy.",
      note: "Designed to live with",
    },
  };

  return (
    <main className="pf-studio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Italiana&display=swap');
        .pf-studio, .pf-studio * { box-sizing: border-box; }
        .pf-studio {
          --shell: #f0eee6; --ink: #263432; --muted: #697670; --line: #d2d5ca;
          --accent: #a35f45; --deep: #253632;
          width: 100%; min-height: 100dvh; padding: 23px clamp(17px, 4vw, 36px) 22px;
          overflow: auto; background: var(--shell); color: var(--ink);
          font-family: 'DM Sans', sans-serif; position: relative; isolation: isolate;
        }
        .pf-studio:before {
          content: ''; position: fixed; inset: 0; z-index: -1; pointer-events: none; opacity: .14;
          background-image: radial-gradient(#707a69 0.45px, transparent .65px); background-size: 5px 5px;
        }
        .pf-head { display:flex; align-items:center; justify-content:space-between; gap:12px; padding-bottom:15px; border-bottom:1px solid var(--line); }
        .pf-brand { font-size:9px; letter-spacing:.22em; font-weight:700; white-space:nowrap; }
        .pf-head-right { display:flex; align-items:center; gap:12px; color:var(--muted); font-family:'DM Mono',monospace; font-size:8px; letter-spacing:.08em; }
        .pf-count { border:1px solid var(--line); border-radius:99px; padding:6px 9px; }
        .pf-intro { display:flex; justify-content:space-between; align-items:end; gap:12px; padding:16px 0 13px; }
        .pf-kicker { color:var(--accent); font:500 8px 'DM Mono',monospace; letter-spacing:.15em; text-transform:uppercase; margin:0 0 5px; }
        .pf-intro h1 { font:400 clamp(25px,5vw,37px)/.98 'Italiana', Georgia,serif; letter-spacing:-.025em; margin:0; }
        .pf-code { text-align:right; color:var(--muted); font:8px/1.7 'DM Mono',monospace; letter-spacing:.08em; white-space:nowrap; }
        .pf-visual { height:clamp(230px,38vh,310px); position:relative; overflow:hidden; background:#b7ab97; }
        .pf-visual img { width:100%;height:100%;object-fit:cover;object-position:center 53%;display:block;filter:saturate(.79); }
        .pf-visual:after { content:''; position:absolute; inset:48% 0 0; background:linear-gradient(0deg,rgba(24,37,33,.56),transparent); pointer-events:none; }
        .pf-image-label { position:absolute;z-index:1;left:14px;bottom:13px;color:#f5f0e5;font:8px 'DM Mono',monospace;letter-spacing:.1em;text-transform:uppercase; }
        .pf-save { position:absolute;z-index:2;right:12px;top:12px;border:1px solid rgba(247,242,231,.76);background:rgba(241,237,226,.84);color:var(--ink);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;font-size:17px;cursor:pointer;transition:transform .2s,background .2s; }
        .pf-save:hover { transform:scale(1.06); background:#fffaf0; }
        .pf-under { display:grid;grid-template-columns:1.05fr .95fr; gap:22px; padding:17px 0 13px; border-bottom:1px solid var(--line); }
        .pf-tabs { display:flex;gap:18px;border-bottom:1px solid var(--line); margin-bottom:12px; }
        .pf-tab { border:0;background:none;padding:0 0 8px;color:#8b9288;font:500 9px 'DM Mono',monospace;cursor:pointer;position:relative; }
        .pf-tab[aria-selected="true"] { color:var(--ink); }
        .pf-tab[aria-selected="true"]:after { content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;background:var(--accent); }
        .pf-detail h2 { font:400 22px/1.1 'Italiana',Georgia,serif;margin:0 0 7px; }
        .pf-detail p { color:#596761;font-size:10px;line-height:1.55;margin:0;max-width:290px; }
        .pf-note { display:inline-block;margin-top:10px;color:var(--accent);font:8px 'DM Mono',monospace;letter-spacing:.06em; }
        .pf-options { padding-left:19px;border-left:1px solid var(--line); }
        .pf-options-title { margin:0 0 9px;color:var(--muted);font:8px 'DM Mono',monospace;letter-spacing:.12em;text-transform:uppercase; }
        .pf-swatches { display:flex;gap:8px; }
        .pf-swatch { width:31px;height:31px;padding:3px;border:1px solid transparent;border-radius:50%;background:transparent;cursor:pointer; }
        .pf-swatch[aria-pressed="true"] { border-color:var(--ink); }
        .pf-swatch span { width:100%;height:100%;display:block;border-radius:50%;border:1px solid rgba(38,52,50,.15); }
        .pf-swatch-name { font-size:10px;color:var(--ink);margin:7px 0 2px; }
        .pf-swatch-meta { color:var(--muted);font:7px 'DM Mono',monospace;letter-spacing:.04em; }
        .pf-bottom { display:flex;align-items:center;justify-content:space-between;gap:15px;padding-top:13px; }
        .pf-price-label { color:var(--muted);font:7px 'DM Mono',monospace;letter-spacing:.12em;text-transform:uppercase; }
        .pf-price { font:400 21px 'Italiana',Georgia,serif;margin-top:2px; }
        .pf-actions { display:flex;align-items:center;gap:8px; }
        .pf-sample { background:transparent;color:var(--ink);border:1px solid var(--line);padding:11px 12px;font:500 8px 'DM Mono',monospace;letter-spacing:.045em;cursor:pointer; }
        .pf-add { border:0;background:var(--deep);color:#f1eee4;padding:12px 14px;font:500 8px 'DM Mono',monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:background .2s,transform .2s; }
        .pf-add:hover { background:#3b514a;transform:translateY(-1px); }
        .pf-status { min-height:14px;text-align:right;color:var(--accent);font:8px 'DM Mono',monospace;margin-top:7px; }
        @media(max-width:520px) {
          .pf-studio { padding:18px 17px 20px; }
          .pf-head-right { gap:7px; }
          .pf-under { grid-template-columns:1fr;gap:14px; }
          .pf-options { padding:12px 0 0;border-left:0;border-top:1px solid var(--line);display:grid;grid-template-columns:1fr auto;align-items:center; }
          .pf-options-title { grid-column:1/-1;margin-bottom:7px; }
          .pf-swatch-name { margin:0; }
          .pf-swatch-meta { grid-column:1; }
          .pf-swatches { grid-column:2;grid-row:2; }
          .pf-bottom { align-items:end; }
          .pf-actions { flex-direction:column;align-items:stretch; }
          .pf-sample,.pf-add { padding:10px 11px; }
        }
        @media(prefers-reduced-motion:reduce) { .pf-studio *, .pf-studio *:before { transition:none!important; } }
      `}</style>
      <header className="pf-head">
        <div className="pf-brand">PRINCE DOGGIE DECOR</div>
        <div className="pf-head-right"><span>OBJECT STUDY 04</span><span className="pf-count">01 / 03</span></div>
      </header>
      <section className="pf-intro">
        <div><p className="pf-kicker">The water collection</p><h1>Versailles fountain</h1></div>
        <div className="pf-code">HAND-FINISHED<br/>ROMAN TRAVERTINE</div>
      </section>
      <div className="pf-visual">
        <img src="/__mockup/images/prince-fountain.jpg" alt="Cream poodle beside the sculptural Versailles travertine fountain" />
        <button className="pf-save" onClick={() => setSaved(!saved)} aria-label={saved ? "Remove from saved pieces" : "Save this piece"} aria-pressed={saved}>{saved ? "♥" : "♡"}</button>
        <span className="pf-image-label">A considered place for the everyday</span>
      </div>
      <section className="pf-under">
        <div className="pf-detail">
          <div className="pf-tabs" role="tablist" aria-label="Product details">
            {(["Stone", "Flow", "Care"] as DetailTab[]).map((item) => (
              <button className="pf-tab" role="tab" aria-selected={tab === item} key={item} onClick={() => setTab(item)}>{item}</button>
            ))}
          </div>
          <h2>{details[tab].title}</h2>
          <p>{details[tab].copy}</p>
          <span className="pf-note">{details[tab].note}</span>
        </div>
        <div className="pf-options">
          <p className="pf-options-title">Choose your stone</p>
          <div className="pf-swatches">
            <button className="pf-swatch" aria-label="Ivory travertine" aria-pressed={finish === "Ivory"} onClick={() => setFinish("Ivory")}><span style={{ background: "linear-gradient(140deg,#e2d7c4,#b8a68b)" }} /></button>
            <button className="pf-swatch" aria-label="Silver travertine" aria-pressed={finish === "Silver"} onClick={() => setFinish("Silver")}><span style={{ background: "linear-gradient(140deg,#c4c7bd,#92998e)" }} /></button>
            <button className="pf-swatch" aria-label="Rose travertine" aria-pressed={finish === "Rose"} onClick={() => setFinish("Rose")}><span style={{ background: "linear-gradient(140deg,#d7b9a7,#a88270)" }} /></button>
          </div>
          <div className="pf-swatch-name">{finish} travertine</div>
          <div className="pf-swatch-meta">NATURAL STONE · MADE TO ORDER</div>
        </div>
      </section>
      <footer>
        <div className="pf-bottom">
          <div><div className="pf-price-label">From</div><div className="pf-price">$680</div></div>
          <div className="pf-actions">
            <button className="pf-sample" onClick={() => setSampleRequested(true)}>{sampleRequested ? "SAMPLE REQUESTED" : "REQUEST A STONE SAMPLE"}</button>
            <button className="pf-add" onClick={() => setSampleRequested(true)}>ENQUIRE ↗</button>
          </div>
        </div>
        <div className="pf-status" aria-live="polite">{sampleRequested ? `A ${finish.toLowerCase()} stone consultation is on your list.` : saved ? "Saved to your considered pieces." : ""}</div>
      </footer>
    </main>
  );
}
