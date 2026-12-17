"use client";

import { useMemo, useState } from "react";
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
      setRes({ ok: false, title: "Code postal à 5 chiffres", text: "Exemple : 24100 pour Bergerac." });
      return;
    }
    if (v.startsWith("24")) {
      const town = zones[v];
      setRes({
        ok: true,
        title: `Oui ! On intervient ${town ? "à " + town : "au " + v}.`,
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
      <h2>On intervient chez vous ?</h2>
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

export function QuoteForm() {
  const [f, setF] = useState({ nom: "", tel: "", ville: "", besoin: jobs[0].label, msg: "" });
  const [opened, setOpened] = useState(false);
  const body = useMemo(
    () =>
      `Bonjour Phil & Jo, demande de devis.\nNom : ${f.nom}\nTél : ${f.tel}\nCommune : ${f.ville}\nBesoin : ${f.besoin}\n${f.msg}`,
    [f]
  );
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setOpened(true);
    window.location.href = `sms:${PHONE_SMS}?&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="quote" onSubmit={submit}>
      <div className="grid2">
        <label>Votre nom<input id="nom" required value={f.nom} onChange={set("nom")} autoComplete="name" /></label>
        <label>Téléphone<input id="tel" required type="tel" value={f.tel} onChange={set("tel")} autoComplete="tel" /></label>
        <label>Commune<input id="ville" required value={f.ville} onChange={set("ville")} placeholder="Bergerac" /></label>
        <label>Besoin
          <select id="besoin" value={f.besoin} onChange={set("besoin")}>
            {jobs.map((j) => <option key={j.id}>{j.label}</option>)}
            <option>Autre</option>
          </select>
        </label>
      </div>
      <label>Décrivez le problème<textarea id="msg" rows={4} value={f.msg} onChange={set("msg")} placeholder="Ex. : fuite sous l'évier depuis ce matin" /></label>
      <button className="btn lime wide" type="submit">Envoyer ma demande par SMS</button>
      {opened && (
        <p className="note" role="status">
          Votre application Messages s'ouvre avec la demande prête. Il ne reste qu'à appuyer sur Envoyer.
          Sinon, appelez le <a href={`tel:${PHONE_TEL}`}>07 68 53 29 49</a>.
        </p>
      )}
    </form>
  );
}
