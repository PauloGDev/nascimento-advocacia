import { Menu, X } from "lucide-react";
import { useState } from "react";
import { appConfig } from "../../config/app.config";
import { BrandMark } from "../ui/BrandMark";
import { WhatsAppButton } from "../ui/WhatsAppButton";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header"><div className="container header-inner"><a className="brand" href="#inicio" aria-label="Nascimento Advocacia — início"><BrandMark /></a><button type="button" className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-principal" aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X /> : <Menu />}</button><nav id="menu-principal" aria-label="Navegação principal" className={open ? "nav open" : "nav"}>{appConfig.navigation.map((item) => <a key={item.to} href={item.to} onClick={close}>{item.label}</a>)}<WhatsAppButton className="nav-button">Falar com advogado</WhatsAppButton></nav></div></header>;
}
