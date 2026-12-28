import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, MessageCircle, Youtube } from "lucide-react";

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/eminser.sas/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/eminser.sas1/", Icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/eminser/home/", Icon: Linkedin },
  { label: "YouTube", href: "https://www.youtube.com/@eminser", Icon: Youtube },
];

const attentionChannels = [
  { label: "Atención al cliente", email: "Atencionalcliente@eminser.com.co", phone: "" },
  { label: "Reclutamiento", email: "reclutamiento@eminser.com.co", phone: "+57 318 5896322" },
  { label: "Comercial", email: "comercial@eminser.com.co", phone: "+57 350 2526713" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-card py-12">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          <Link to="/" aria-label="Eminser — Inicio" className="block w-52 max-w-full self-start">
            <img src="/logo-eminser-transparent.png" alt="Eminser — Empresa de Servicios Integrales" width={1869} height={842} className="block w-full h-auto" />
          </Link>
          <div>
            <h2 className="font-semibold text-foreground">Explora</h2>
            <nav aria-label="Navegación del pie de página" className="mt-5 flex flex-col items-start gap-3 text-sm text-muted-foreground">
              <Link to="/quienes-somos" className="hover:text-foreground">Quiénes somos</Link>
              <Link to="/servicios" className="hover:text-foreground">Servicios</Link>
              <Link to="/trabaja-con-nosotros" className="hover:text-foreground">Trabaja con nosotros</Link>
              <Link to="/blog" className="hover:text-foreground">Blog / noticias</Link>
              <Link to="/empleados" className="hover:text-foreground">Empleados actuales</Link>
            </nav>
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Redes sociales</h2>
            <div className="mt-5 flex flex-col items-start gap-4 text-sm text-muted-foreground">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-foreground"><Icon aria-hidden="true" className="size-4" />{label}<span className="sr-only"> (abre en otra pestaña)</span></a>
              ))}
            </div>
          </div>
          <div>
            <h2 id="contacto" className="font-semibold text-foreground">Canales de atención</h2>
            <div className="mt-5 space-y-5 text-sm text-muted-foreground">
              <div>
                <p>WhatsApp comercial</p>
                <a href="https://wa.me/573118556930" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-semibold text-foreground hover:text-primary"><MessageCircle aria-hidden="true" className="size-5" />+57 311 855 6930<span className="sr-only"> (abre WhatsApp en otra pestaña)</span></a>
              </div>
              {attentionChannels.map((channel) => (
                <div key={channel.label}>
                  <p>{channel.label}</p>
                  <a href={`mailto:${channel.email}`} className="mt-2 block break-words font-semibold text-foreground hover:text-primary">{channel.email}</a>
                  {channel.phone && <a href={`tel:${channel.phone.replace(/\s/g, "")}`} className="mt-1 block font-semibold text-foreground hover:text-primary">{channel.phone}</a>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-border/60 pt-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Eminser · Colombia</p>
      </div>
    </footer>
  );
}
