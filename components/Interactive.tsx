"use client";

import { useEffect, useState } from "react";
import { jobs, zones, PHONE_SMS, PHONE_TEL } from "./data";

function nextVisit() {
  const d = new Date();
  let added = 0;
  while (added < 1) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) added++;
  }
  return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

const near = ["33", "47", "46", "19", "16", "87"];

export function ZoneChecker() {
  const [cp, setCp] = useState("");
  const [res, setRes] = useState<null | { ok: boolean; title: string; text: string }>(null);

  function check(e: React.FormEvent) {
    e.preventDefault();
    const v = cp.trim();
    if (!/^\d{5}$/.test(v)) {
      setRes({ ok: false, title: "Code postal à 5 chiffres", text: "Exemple : 24100 pour Bergerac." });
      return;
    }
    window.dispatchEvent(new CustomEvent("cp-checked", { detail: v }));
    if (v.startsWith("24")) {
      const town = zones[v];
      setRes({
        ok: true,
        title: `Oui ! On intervient ${town ? "à " + town : "au " + v}.`,
        text: `Passage possible dès ${nextVisit()}. Comptez environ 20 minutes pour le diagnostic.`,
      });
    } else if (near.includes(v.slice(0, 2))) {
      setRes({ ok: false, title: "Juste à côté de notre zone", text: "Appelez-nous, on voit ensemble si on peut passer." });
    } else {
      setRes({ ok: false, title: "Hors de notre zone", text: "On intervient dans toute la Dordogne (24)." });
    }
  }

  return (
    <div className="checker">
      <h2>On intervient chez vous ?</h2>
      <p className="muted">Tapez votre code postal. Ça prend deux secondes.</p>
      <form onSubmit={check} className="checker-row">
        <input
          id="cp"
          inputMode="numeric"
          maxLength={5}
          placeholder="24100"
          value={cp}
          onChange={(e) => setCp(e.target.value.replace(/\D/g, ""))}
          aria-label="Code postal"
        />
        <button className="btn lime" type="submit">Vérifier</button>
      </form>
      {res && (
        <div className={res.ok ? "result ok" : "result"} role="status">
          <strong>{res.title}</strong>
          <span>{res.text}</span>
        </div>
      )}
      <a className="btn blue wide" href="#devis">Réserver mon passage gratuit</a>
    </div>
  );
}

const euro = (n: number) => n.toLocaleString("fr-FR") + " €";

export function Estimator() {
  const [jobId, setJobId] = useState(jobs[0].id);
  const job = jobs.find((j) => j.id === jobId)!;
  const [qty, setQty] = useState(job.min);
  const n = Math.min(Math.max(qty, job.min), job.max);
  const price = job.base + (n - job.min) * job.step;
  const label = job.fmt ? job.fmt(n) : String(n);

  return (
    <div className="estimator">
      <p className="kicker light">Le métier</p>
      <div className="chips">
        {jobs.map((j) => (
          <button
            key={j.id}
            className={j.id === jobId ? "chip on" : "chip"}
            onClick={() => { setJobId(j.id); setQty(j.min); }}
            type="button"
          >
            {j.label}
          </button>
        ))}
      </div>
      <p className="kicker light">{job.unit}</p>
      <div className="qty"><span>{label}</span></div>
      <input
        id="qty"
        type="range"
        min={job.min}
        max={job.max}
        value={n}
        onChange={(e) => setQty(Number(e.target.value))}
        aria-label={job.unit}
      />
      <div className="estimate">
        <span className="muted">Estimation pour votre intervention</span>
        <strong>dès {euro(price)}</strong>
        <small>Prix indicatif TTC. Devis exact gratuit avant tout travaux.</small>
        <a className="btn lime wide" href="#devis">Avoir mon prix exact</a>
      </div>
    </div>
  );
}

const needs = ["Fuite d'eau", "Débouchage", "Chauffe-eau", "Chaudière / chauffage", "Robinetterie", "Salle de bain"];
const whens = ["Dès que possible", "Ce mois-ci", "Dans les 3 mois", "Juste un prix"];

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState("");
  const [when, setWhen] = useState("");
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [cp, setCp] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setCp((e as CustomEvent<string>).detail);
    window.addEventListener("cp-checked", on);
    return () => window.removeEventListener("cp-checked", on);
  }, []);

  const body = `Bonjour Phil & Jo, demande de devis gratuit.\nBesoin : ${need}\nQuand : ${when}\nNom : ${nom}\nTél : ${tel}\nCode postal : ${cp}`;

  function send() {
    setSent(true);
    window.location.href = `sms:${PHONE_SMS}?&body=${encodeURIComponent(body)}`;
  }

  const titles = ["De quoi avez-vous besoin\u00a0?", "C'est pour quand\u00a0?", "Vos coordonnées", "Votre demande"];

  return (
    <div className="quote">
      <div className="bar"><span style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
      <h3>{titles[step]}</h3>

      {step === 0 && (
        <div className="tiles">
          {needs.map((n) => (
            <button key={n} type="button" className={need === n ? "tile on" : "tile"} onClick={() => { setNeed(n); setStep(1); }}>{n}</button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="tiles">
          {whens.map((w) => (
            <button key={w} type="button" className={when === w ? "tile on" : "tile"} onClick={() => { setWhen(w); setStep(2); }}>{w}</button>
          ))}
        </div>
      )}

      {step === 2 && (
        <form className="fields" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
          <input id="q-nom" required placeholder="Votre nom" value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="name" />
          <input id="q-tel" required type="tel" placeholder="Téléphone" value={tel} onChange={(e) => setTel(e.target.value)} autoComplete="tel" />
          <input id="q-cp" required inputMode="numeric" maxLength={5} placeholder="Code postal" value={cp} onChange={(e) => setCp(e.target.value.replace(/\D/g, ""))} />
          <div className="q-nav">
            <button type="button" className="back" onClick={() => setStep(1)} aria-label="Retour">←</button>
            <button type="submit" className="btn blue grow">Voir ma demande</button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="fields">
          <ul className="recap">
            <li><span>Besoin</span>{need}</li>
            <li><span>Quand</span>{when}</li>
            <li><span>Contact</span>{nom} · {tel}</li>
            <li><span>Code postal</span>{cp}</li>
          </ul>
          <div className="q-nav">
            <button type="button" className="back" onClick={() => setStep(2)} aria-label="Retour">←</button>
            <button type="button" className="btn blue grow" onClick={send}>Envoyer ma demande</button>
          </div>
          {sent && (
            <p className="note" role="status">
              Votre application Messages s'ouvre avec la demande prête : appuyez sur Envoyer.
              Sinon, appelez le <a href={`tel:${PHONE_TEL}`}>{"07\u00a068\u00a053\u00a029\u00a049"}</a>.
            </p>
          )}
        </div>
      )}

      {step > 0 && step < 2 && (
        <button type="button" className="back" onClick={() => setStep(step - 1)} aria-label="Retour">←</button>
      )}
    </div>
  );
}
