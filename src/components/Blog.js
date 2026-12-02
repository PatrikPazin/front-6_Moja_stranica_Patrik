import { Fragment, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Slika from './Slika';
import { clanci } from '../data';

function formatirajDatum(iso) {
  return new Date(iso + "T00:00").toLocaleDateString("hr-HR", {
    day: "numeric", month: "long", year: "numeric",
  });
}

const FONT_DATUM = "1rem";
const FONT_IZVOR = "0.875rem";
const FONT_NASLOV_KARTICE = "1.375rem";
const FONT_NASLOV_CLANKA = "1.625rem";
const FONT_TEKST = "1.1875rem";
const RAZMAK_NASLOV = "calc(.5rem + 10px)";

function Izvor({ tekst, razmak = "mt-1" }) {
  if (!tekst) return null;
  return <p className={`text-black text-end mb-0 ${razmak}`} style={{ fontSize: FONT_IZVOR }}>{tekst}</p>;
}

function SlikaClanka({ clanak, klasa, minVisina }) {
  return clanak.slika ? (
    <div className={`${klasa} bg-white position-relative`} style={{ minHeight: minVisina }}>
      <Slika
        src={clanak.slika} alt={clanak.slikaAlt || ""}
        className="position-absolute top-0 start-0 w-100 h-100 p-2"
        style={{ objectFit: "contain" }}
      />
    </div>
  ) : (
    <div className={`${klasa} bg-white text-secondary d-flex align-items-center justify-content-center py-5`} aria-hidden="true">
      slika
    </div>
  );
}

function Post({ clanak, id, aktivan, istaknut, podijeljeno, onOtvori }) {
  const naslov = (
    <h2 className="card-title" style={{ fontSize: FONT_NASLOV_KARTICE, marginBottom: RAZMAK_NASLOV }}>{clanak.naslov}</h2>
  );
  return (
    <article id={`kartica-clanka-${id}`} className={"card h-100 overflow-hidden" + (istaknut ? " kartica-istaknuta" : "")}>
      <div className="row g-0 h-100">
        {!clanak.bezSlike && (
          <div className="col-12 col-sm-4 d-flex flex-column bg-white">
            <SlikaClanka clanak={clanak} klasa="flex-grow-1" minVisina={240} />
            <Izvor tekst={clanak.izvor} razmak="mt-0 px-2 pb-1" />
          </div>
        )}
        <div className={clanak.bezSlike ? "col-12 card-body d-flex flex-column text-center" : "col-12 col-sm-8 card-body d-flex flex-column"}>
          {clanak.bezSlike && naslov}
          {clanak.datum && (
            <time dateTime={clanak.datum} className="text-black" style={{ fontSize: FONT_DATUM }}>
              {formatirajDatum(clanak.datum)}
            </time>
          )}
          {!clanak.bezSlike && naslov}
          <p className={"card-text text-secondary text-wrap text-break" + (clanak.bezSlike ? " text-start" : "")} style={{ whiteSpace: "pre-line", fontSize: FONT_TEKST }}>{clanak.sazetak}</p>

          {!clanak.bezGumba && (
            <button
              id={`gumb-clanka-${id}`}
              className="btn btn-outline-success gumb-clanak d-inline-flex mt-auto align-self-end"
              aria-haspopup={podijeljeno ? undefined : "dialog"}
              aria-current={aktivan ? "true" : undefined}
              onClick={onOtvori}
            >
              <span>Pročitaj cijeli članak</span>
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function ClanakSadrzaj({ clanak, onZatvori }) {
  const datum = clanak.datum && (
    <time dateTime={clanak.datum} className="text-black" style={{ fontSize: FONT_DATUM }}>{formatirajDatum(clanak.datum)}</time>
  );
  const naslov = (
    <h2 id="clanak-naslov" className="card-title" style={{ fontSize: FONT_NASLOV_CLANKA, marginBottom: RAZMAK_NASLOV }}>{clanak.naslov}</h2>
  );
  return (
    <>
      <div className="d-flex justify-content-end">
        <button type="button" className="btn btn-outline-success" onClick={onZatvori} aria-label="Zatvori članak">
          Zatvori ✕
        </button>
      </div>

      {clanak.bezSlike ? <div className="text-center">{naslov}{datum}</div> : <>{datum}{naslov}</>}
      {clanak.tekst.map((o, i) => <p key={i} className="mb-3" style={{ fontSize: FONT_TEKST }}>{o}</p>)}
    </>
  );
}

function ClanakPanel({ clanak, onZatvori }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return (
    <aside className="clanak-panel" tabIndex={-1} ref={ref} aria-labelledby="clanak-naslov">
      <ClanakSadrzaj clanak={clanak} onZatvori={onZatvori} />
    </aside>
  );
}

function ClanakModal({ clanak, onZatvori }) {
  const dijalogRef = useRef(null);

  useEffect(() => {
    const prethodni = document.activeElement;
    const staroPrepunjenje = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dijalogRef.current?.focus();

    const naTipku = (e) => {
      if (e.key === "Escape") onZatvori();
    };
    document.addEventListener("keydown", naTipku);
    return () => {
      document.removeEventListener("keydown", naTipku);
      document.body.style.overflow = staroPrepunjenje;
      prethodni?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zadrziFokus = (e) => {
    if (e.key !== "Tab") return;
    const elementi = dijalogRef.current.querySelectorAll("button, a[href]");
    if (elementi.length === 0) { e.preventDefault(); return; }
    const prvi = elementi[0];
    const zadnji = elementi[elementi.length - 1];
    if (e.shiftKey && (document.activeElement === prvi || document.activeElement === dijalogRef.current)) {
      e.preventDefault(); zadnji.focus();
    } else if (!e.shiftKey && document.activeElement === zadnji) {
      e.preventDefault(); prvi.focus();
    }
  };

  return (
    <div
      className="clanak-pozadina"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onZatvori(); }}
    >
      <div
        className="clanak-modal"
        role="dialog" aria-modal="true" aria-labelledby="clanak-naslov"
        tabIndex={-1} ref={dijalogRef} onKeyDown={zadrziFokus}
      >
        <ClanakSadrzaj clanak={clanak} onZatvori={onZatvori} />
      </div>
    </div>
  );
}

function useVeliki() {
  const upit = "(min-width: 992px)";
  const [veliki, setVeliki] = useState(() => window.matchMedia(upit).matches);
  useEffect(() => {
    const m = window.matchMedia(upit);
    const promjena = () => setVeliki(m.matches);
    m.addEventListener("change", promjena);
    return () => m.removeEventListener("change", promjena);
  }, []);
  return veliki;
}

function Blog() {
  const [otvoreniId, setOtvoreniId] = useState(null);
  const [istaknutiId, setIstaknutiId] = useState(null);
  const veliki = useVeliki();
  const podijeljeno = veliki && otvoreniId !== null;

  const { state, key } = useLocation();
  useEffect(() => {
    const i = clanci.findIndex(c => c.naslov === state?.clanak);
    if (i < 0) return;
    setIstaknutiId(i);
    const mirno = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kartica = document.getElementById(`kartica-clanka-${i}`);
    kartica?.scrollIntoView({ behavior: mirno ? "auto" : "smooth", block: "center" });
    document.getElementById(`gumb-clanka-${i}`)?.focus({ preventScroll: true });
  }, [state, key]);

  const zatvoriPanel = () => {
    const id = otvoreniId;
    setOtvoreniId(null);
    setTimeout(() => document.getElementById(`gumb-clanka-${id}`)?.focus(), 0);
  };

  const prviBezSlike = clanci.findIndex(c => c.bezSlike);
  const praznoMjesto = prviBezSlike > 0 && prviBezSlike % 2 === 1;

  const popis = clanci.map((c, i) => (
    <Post
      key={i} clanak={c} id={i}
      aktivan={otvoreniId === i} istaknut={istaknutiId === i} podijeljeno={podijeljeno}
      onOtvori={() => { setOtvoreniId(i); setIstaknutiId(null); }}
    />
  ));

  return (
    <section className="container py-5">
      <div className="text-center" style={{ marginBottom: "calc(1.5rem + 20px)" }}>
        <h2
          aria-label="Blog"
          className="h2 mb-0"
          style={{
            fontSize: "clamp(2rem, 6vw, 4rem)", lineHeight: 1,
            paddingTop: "1.3em", paddingBottom: "calc(1.3em + 5px)",
            isolation: "isolate",
            position: "relative", top: -2.5,
            marginBottom: "calc(.5rem + 40px)",
          }}
        >
          <span aria-hidden="true">
            Bl
            <span style={{ position: "relative" }}>
              o
              <span className="blog-pojas" aria-hidden="true" />
              <span
                className="position-absolute top-50 start-50"
                style={{
                  width: "3.6em", height: "3.6em", border: "2px solid #000", borderRadius: "50%",
                  transform: "translate(-50%, calc(-50% + 5px))", zIndex: -1, pointerEvents: "none",
                }}
              >
                <svg
                  viewBox="0 0 100 100" focusable="false"
                  className="position-absolute top-0 start-0 w-100 h-100"
                  fill="none" stroke="#000" strokeWidth="1"
                >
                  <circle cx="50" cy="50" r="37.5" vectorEffect="non-scaling-stroke" />
                  <circle cx="50" cy="50" r="25" vectorEffect="non-scaling-stroke" />
                  <circle cx="50" cy="50" r="12.5" vectorEffect="non-scaling-stroke" />
                  <line x1="0" y1="50" x2="100" y2="50" vectorEffect="non-scaling-stroke" />
                  <line x1="50" y1="0" x2="50" y2="100" vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
              <span
                className="position-absolute top-50 start-50"
                style={{ width: 8, height: 8, background: "red", borderRadius: "50%", transform: "translate(-50%, calc(-50% + 5px))", zIndex: 1 }}
              />
            </span>
            g
          </span>
        </h2>
        <p className="text-black mb-0" style={{ fontSize: "clamp(1.1rem, 3vw, 2rem)" }}>Savjeti i objašnjenja geodetskih postupaka.</p>
      </div>

      {podijeljeno ? (
        <div className="row g-3">
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-3">{popis}</div>
          </div>
          <div className="col-lg-6">
            <ClanakPanel key={otvoreniId} clanak={clanci[otvoreniId]} onZatvori={zatvoriPanel} />
          </div>
        </div>
      ) : (
        <>
          <div className="row g-3">
            {popis.map((p, i) => (
              <Fragment key={i}>
                {praznoMjesto && i === prviBezSlike && <div className="col-lg-6 d-none d-lg-block" aria-hidden="true" />}
                <div className="col-12 col-lg-6">{p}</div>
              </Fragment>
            ))}
          </div>

          {otvoreniId !== null && (
            <ClanakModal clanak={clanci[otvoreniId]} onZatvori={() => setOtvoreniId(null)} />
          )}
        </>
      )}
    </section>
  );
}

export default Blog;
