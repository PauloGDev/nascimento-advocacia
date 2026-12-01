import { Award, Handshake, House, Landmark, Lock, MonitorSmartphone, Scale, ShieldCheck, UserCheck, Users } from "lucide-react";
import crest from "../../../assets/brasao-nascimento.webp";
import { templateConfig as site } from "../../../config/template.config";
import { photo } from "../../../config/photos";
import { WhatsAppButton } from "../../../shared/ui/WhatsAppButton";

const serviceIcons = [Handshake, Scale, Landmark, House, Users];
const highlightIcons = [Award, MonitorSmartphone, ShieldCheck];
const authorityIcons = [Award, MonitorSmartphone, UserCheck, Lock];

function Photo({ name, className = "", eager = false }) {
  const image = photo(name);
  if (!image) return null;
  return <figure className={`photo ${className}`.trim()}><img src={image.src} width={image.width} height={image.height} alt={image.alt} {...(eager ? { fetchpriority: "high", decoding: "async" } : { loading: "lazy", decoding: "async" })} /></figure>;
}

function CrestPanel({ className = "" }) {
  return <div className={`crest-panel ${className}`.trim()}><img src={crest} width="468" height="560" alt="" loading="lazy" /></div>;
}

export function HomePage() {
  const { hero, pains, services, authority, faq, closing } = site;
  const heroPhoto = photo("hero");
  const officePhoto = photo("escritorio");

  return <>
    <section className={heroPhoto ? "hero has-photo" : "hero"} id="inicio" aria-labelledby="titulo-principal">
      {heroPhoto && <img className="hero-bg" src={heroPhoto.src} width={heroPhoto.width} height={heroPhoto.height} alt="" fetchpriority="high" decoding="async" />}
      <div className="hero-overlay" />
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="kicker">{hero.kicker}</span>
          <h1 id="titulo-principal">{hero.title}</h1>
          <p className="hero-lead">{hero.description}</p>
          <WhatsAppButton>{hero.cta}</WhatsAppButton>
          <p className="microcopy">{hero.microcopy}</p>
        </div>
        {!heroPhoto && <div className="hero-crest"><img src={crest} width="468" height="560" alt="Brasão da Nascimento Advocacia" fetchpriority="high" /></div>}
      </div>
      <div className="container">
        <ul className="hero-highlights" aria-label="Diferenciais do atendimento">
          {hero.highlights.map((item, index) => { const Icon = highlightIcons[index] || ShieldCheck; return <li key={item}><Icon aria-hidden="true" />{item}</li>; })}
        </ul>
      </div>
    </section>

    <section className="section pains-section" id="situacoes" aria-labelledby="titulo-situacoes">
      <div className="container pains-grid">
        <div className="pains-intro">
          <span className="kicker">{pains.kicker}</span>
          <h2 id="titulo-situacoes">{pains.title}</h2>
          <p>{pains.intro}</p>
          <Photo name="situacoes" />
        </div>
        <div className="pains-list">
          {pains.items.map((item, index) => <article key={item.title} className="pain-card"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}
          <WhatsAppButton>{pains.cta}</WhatsAppButton>
        </div>
      </div>
    </section>

    <section className="section services-section" id="servicos" aria-labelledby="titulo-servicos">
      <div className="container">
        <div className="section-heading">
          <span className="kicker">{services.kicker}</span>
          <h2 id="titulo-servicos">{services.title}</h2>
          <p>{services.intro}</p>
        </div>
        <Photo name="servicos" className="wide" />
        <div className="service-cards">
          {services.items.map((item, index) => { const Icon = serviceIcons[index] || Scale; return <article key={item.title}><Icon aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p></article>; })}
        </div>
        <div className="section-closing">
          <p>{services.closing}</p>
          <WhatsAppButton>{services.cta}</WhatsAppButton>
        </div>
      </div>
    </section>

    <section className="section about-section" id="escritorio" aria-labelledby="titulo-escritorio">
      <div className="container about-grid">
        <div className="about-media">{officePhoto ? <Photo name="escritorio" /> : <CrestPanel />}<p className="about-names">{site.professional.lawyers.map((lawyer) => lawyer.name).join(" · ")}</p></div>
        <div className="about-copy">
          <span className="kicker">{authority.kicker}</span>
          <h2 id="titulo-escritorio">{authority.title}</h2>
          {authority.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <ul className="authority-list">
            {authority.items.map((item, index) => { const Icon = authorityIcons[index] || ShieldCheck; return <li key={item.title}><Icon aria-hidden="true" /><div><h3>{item.title}</h3><p>{item.text}</p></div></li>; })}
          </ul>
          <WhatsAppButton>{authority.cta}</WhatsAppButton>
        </div>
      </div>
    </section>

    <section className="section faq-section" id="duvidas" aria-labelledby="titulo-duvidas">
      <div className="container faq-grid">
        <div className="faq-intro">
          <span className="kicker">{faq.kicker}</span>
          <h2 id="titulo-duvidas">{faq.title}</h2>
          <Photo name="duvidas" />
        </div>
        <div className="faq-list">
          {faq.items.map((item, index) => <details key={item.question} open={index === 0}><summary><h3>{item.question}</h3><i aria-hidden="true">+</i></summary><p>{item.answer}</p></details>)}
        </div>
      </div>
    </section>

    <section className="closing-section" id="contato" aria-labelledby="titulo-contato">
      <div className="container closing-box">
        <img className="closing-crest" src={crest} width="468" height="560" alt="" loading="lazy" />
        <h2 id="titulo-contato">{closing.title}</h2>
        <p>{closing.description}</p>
        <WhatsAppButton>{closing.cta}</WhatsAppButton>
        <p className="microcopy">{closing.microcopy}</p>
      </div>
    </section>
  </>;
}
