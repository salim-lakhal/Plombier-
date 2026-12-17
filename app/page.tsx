import { Logo, Mascot, ServiceArt } from "@/components/Art";
import { Estimator, QuoteForm, ZoneChecker } from "@/components/Interactive";
import { GOOGLE_REVIEWS, PHONE, PHONE_TEL, services, towns } from "@/components/data";

const promises = ["Chantier propre", "Devis clair avant travaux", "Prix fixé à l'avance", "Dépannage rapide", "Artisans du Périgord"];

const reviews = [
  { name: "Charlène A.", when: "Septembre 2026", text: "Merci à Philippe pour sa réactivité et sa gentillesse\u00a0! J'ai eu une fuite d'eau pour laquelle il est intervenu le soir même après mon appel le matin. Il a pris le temps de tout m'expliquer et de me conseiller." },
  { name: "Michel F.", when: "Septembre 2026", text: "Appelé le lundi matin, il était présent le mardi pour le changement du mitigeur. Très professionnel et très réactif, travail réalisé dans les règles de l'art avec du matériel de qualité." },
];

const faq = [
  { q: "Le devis est vraiment gratuit ?", a: "Oui. On passe, on regarde, on vous donne un prix clair. Vous décidez ensuite, sans engagement." },
  { q: "Vous pouvez venir quand ?", a: "Tapez votre code postal en haut de la page pour voir le prochain passage possible. Pour une urgence, appelez directement." },
  { q: "Le prix peut changer ?", a: "Non. Le prix du devis est celui que vous payez. Si on découvre autre chose sur place, on vous demande votre accord avant." },
  { q: "Vous reprenez les anciens équipements ?", a: "Oui, on démonte et on évacue l'ancien chauffe-eau, les robinets ou les sanitaires remplacés." },
  { q: "Je peux fournir mon propre matériel ?", a: "Oui. Donnez-nous la référence avant la visite pour qu'on vérifie la compatibilité et qu'on chiffre la pose." },
];

const steps = [
  { t: "Vous nous appelez", d: "Ou vous envoyez un message. On répond vite, même pour une urgence." },
  { t: "Devis clair", d: "On vous donne le prix avant de commencer. Pas de surprise sur la facture." },
  { t: "On intervient", d: "À l'heure, avec le bon matériel, et en protégeant votre intérieur." },
  { t: "Tout est nickel", d: "On teste, on nettoie, on vous explique. Vous payez quand c'est réglé." },
];

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <Logo light />
          <nav>
            <a href="#services">Services</a>
            <a href="#prix">Tarifs</a>
            <a href="#zone">Zone</a>
          </nav>
          <a className="btn lime sm" href={`tel:${PHONE_TEL}`}>Appeler</a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="kicker lime-t">Plombier chauffagiste · Dordogne</p>
            <h1>Fuite ? Panne ?<br /><span className="hl">On arrive.</span></h1>
            <p className="lead">Fuites, canalisations bouchées, chauffe-eau et chaudières. Prix annoncé avant travaux, équipe soignée, à l'heure.</p>
            <a className="stars" href={GOOGLE_REVIEWS} target="_blank" rel="noreferrer">★★★★★ <b>5,0</b> <span>· 18 avis Google</span></a>
          </div>
          <div className="hero-card">
            <div className="hero-mascot"><Mascot size={130} wave /></div>
            <ZoneChecker />
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Nos engagements">
        <div className="track">
          {[...promises, ...promises, ...promises].map((p, i) => <span key={i}>{p} <b>✦</b></span>)}
        </div>
      </div>

      <section className="sec" id="services">
        <div className="wrap">
          <p className="kicker">Ce qu'on fait</p>
          <div className="sec-head">
            <h2 className="big">Choisissez.<br /><span className="hl blue-t">On répare.</span></h2>
            <Mascot size={90} />
          </div>
          <p className="lead dark">Une petite fuite ou toute la salle de bain : la même équipe, du début à la fin.</p>
          <div className="cards scroll-x">
            {services.map((s) => (
              <article className="card" key={s.title}>
                <span className="pill">{s.tag}</span>
                <ServiceArt icon={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <strong>Dès {s.from.toLocaleString("fr-FR")} €</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec blue-bg" id="prix">
        <div className="wrap price-in">
          <div>
            <p className="kicker lime-t">Guide des prix</p>
            <h2 className="big light">Votre prix en<br /><span className="hl">dix secondes.</span></h2>
            <p className="lead">Choisissez l'intervention, bougez le curseur. Vous avez une idée du budget avant même de nous appeler.</p>
          </div>
          <Estimator />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kicker">Comment ça marche</p>
          <h2 className="big">Quatre étapes.<br /><span className="hl blue-t">Zéro stress.</span></h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.t}><span className="num">{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec avis">
        <div className="wrap">
          <p className="kicker">Avis Google</p>
          <div className="sec-head">
            <h2 className="big">Nos clients<br /><span className="hl blue-t">en parlent.</span></h2>
            <a className="note-badge" href={GOOGLE_REVIEWS} target="_blank" rel="noreferrer"><b>5,0</b><span>★★★★★</span><small>18 avis</small></a>
          </div>
          <div className="reviews">
            {reviews.map((r) => (
              <figure key={r.name} className="review">
                <div className="r-stars">★★★★★</div>
                <blockquote>« {r.text} »</blockquote>
                <figcaption><span className="avatar">{r.name[0]}</span><span><b>{r.name}</b><small>{r.when} · Google</small></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec zone" id="zone">
        <div className="wrap">
          <p className="kicker">Zone d'intervention</p>
          <h2 className="big">Partout en <span className="hl blue-t">Dordogne.</span></h2>
          <div className="towns">{towns.map((t) => <span key={t}>{t}</span>)}<span className="more">et alentours</span></div>
        </div>
      </section>

      <section className="sec" id="devis">
        <div className="wrap devis-in">
          <div>
            <p className="kicker">Devis gratuit</p>
            <div className="sec-head">
              <h2 className="big">Trois clics pour<br /><span className="hl blue-t">un devis gratuit.</span></h2>
              <Mascot size={90} wave />
            </div>
            <p className="lead dark">Pas de long formulaire. Vous choisissez, on vous rappelle. Ou appelez directement le <a className="phone-d" href={`tel:${PHONE_TEL}`}>{PHONE}</a>.</p>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className="sec faq">
        <div className="wrap">
          <p className="kicker">Réponses rapides</p>
          <h2 className="big">Bonnes <span className="hl blue-t">questions.</span></h2>
          <div className="qs">
            {faq.map((q) => (
              <details key={q.q}><summary>{q.q}<span aria-hidden="true">+</span></summary><p>{q.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap final-in">
          <Mascot size={150} wave />
          <div className="final-logo"><Logo light /></div>
          <h2 className="big light">Prêts quand<br /><span className="hl">vous l'êtes.</span></h2>
          <a className="btn lime wide" href="#devis">Avoir mon devis gratuit</a>
          <a className="btn white wide" href={`tel:${PHONE_TEL}`}>Appeler le {PHONE}</a>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <Logo light />
          <p>Plomberie · Chauffage · Salle de bain<br />Bergerac et toute la Dordogne</p>
          <p><a href={`tel:${PHONE_TEL}`}>{PHONE}</a></p>
          <small>Tarifs indicatifs TTC, à confirmer par devis. © {new Date().getFullYear()} Phil &amp; Jo · Site réalisé par haakyl.com</small>
        </div>
      </footer>

      <div className="dock">
        <a className="btn white" href={`tel:${PHONE_TEL}`}>Appeler</a>
        <a className="btn lime" href="#devis">Devis gratuit</a>
      </div>
    </>
  );
}
