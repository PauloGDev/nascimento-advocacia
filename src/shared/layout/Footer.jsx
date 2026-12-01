import logo from "../../assets/logo-nascimento-claro.webp";
import { appConfig } from "../../config/app.config";
import { templateConfig as site, whatsappUrl } from "../../config/template.config";

export function Footer() {
  const { lawyers } = site.professional;
  const hasWhatsapp = whatsappUrl().startsWith("http");
  return <footer>
    <div className="container footer-grid">
      <div className="footer-logo"><img className="footer-brand-logo" src={logo} width="520" height="315" loading="lazy" alt="Nascimento Advocacia e Consultoria Jurídica" /><p>{site.footer.tagline}</p></div>
      <address className="footer-lawyers"><b>ADVOGADOS RESPONSÁVEIS</b>{lawyers.map((lawyer) => <span key={lawyer.name}><strong>{lawyer.name}</strong>{lawyer.oab && <small>{lawyer.oab}</small>}</span>)}<span>{site.location.serviceMode}</span>{hasWhatsapp && <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp: {site.phoneLabel}</a>}{site.contact.email && <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}</address>
      <nav aria-label="Navegação do rodapé"><b>NAVEGAÇÃO</b>{appConfig.navigation.map((item) => <a key={item.to} href={item.to}>{item.label}</a>)}<a href="/politica-de-privacidade.html">Política de Privacidade</a></nav>
    </div>
    <div className="container footer-bottom">
      <p>{site.footer.notice}</p>
      <p>Este material tem caráter meramente informativo e não constitui publicidade profissional nos termos do Provimento nº 205/2021 do CFOAB. As informações aqui veiculadas não garantem resultados específicos.</p>
      <p>© {site.footer.copyrightYear} {site.displayName} — Todos os direitos reservados. <a href="/politica-de-privacidade.html">Política de Privacidade</a>.</p>
    </div>
    <a className="developed-by" href="https://somos4juris.com.br/" target="_blank" rel="noopener noreferrer">Desenvolvido por 4Juris</a>
  </footer>;
}
