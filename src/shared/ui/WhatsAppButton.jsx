import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "../../config/template.config";

export function WhatsAppButton({ children, className = "", message }) {
  const href = whatsappUrl(message);
  const external = href.startsWith("http");
  return <a className={`gold-button ${className}`.trim()} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><MessageCircle aria-hidden="true" />{children}</a>;
}
