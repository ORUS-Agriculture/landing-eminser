import { SectionHeading } from "@/components/SectionHeading";
import { ClientsCarousel } from "@/components/ClientsCarousel";
import { BlogPreview } from "@/components/BlogPreview";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";
import { Reviews } from "@/components/Reviews";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  HeartHandshake, Target, ShieldCheck, ArrowRight,
} from "lucide-react";
import { ServicesBuilding } from "@/components/ServicesBuilding";
import heroBg from "@/assets/hero-image.jpg";
import socialImg from "@/assets/social-impact.jpg";
import vpimage1 from "@/assets/value-proposition-1.jpg";
import vpimage2 from "@/assets/value-proposition-2.jpg";
import vpimage3 from "@/assets/value-proposition-3.jpg";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "Servicios integrales de aseo — Espacios que inspiran" },
      { name: "description", content: "Redefinimos la experiencia de uso de espacios físicos con servicios integrales de aseo que inspiran productividad, bienestar y compromiso social." },
      { property: "og:title", content: "Servicios integrales de aseo — Espacios que inspiran" },
      { property: "og:description", content: "Redefinimos la experiencia de uso de espacios físicos con servicios integrales de aseo que inspiran productividad, bienestar y compromiso social." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <Services />
      <Statistics />
      <ValueProposition />
      <ClientsCarousel />
      <BlogPreview />
      <Reviews />
      <FinalCTA />
      <SiteFooter />
    </div>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col" style={{ background: "#253572" }}>
      <img
        src={heroBg}
        alt="Profesional de aseo limpiando un espacio corporativo moderno y luminoso"
        width={1920}
        height={1088}
        className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 85% 110% at 0% 100%, rgba(37,53,114,0.78), rgba(37,53,114,0.58) 40%, rgba(37,53,114,0.2) 72%, rgba(37,53,114,0))" }} />

      <SiteNavigation overlay />

      {/* Hero content */}
      <div className="relative z-10 w-full flex flex-1 items-center px-5 py-12 sm:px-8 sm:py-20 lg:px-[15vw]">
        <div className="w-full max-w-4xl">
          <ScrollReveal delay={80}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white text-left" style={{ lineHeight: "1.08" }}>
              Un servicio integral con un propósito excepcional.
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <p className="mt-6 max-w-3xl text-lg text-white text-left" style={{ textWrap: "pretty", lineHeight: "1.6" }}>
              Brindamos soluciones integrales en aseo, mantenimiento de infraestructura, fumigación, jardinería, y servicios personalizados para cuidar los espacios físicos que administras.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={240}>
            <div className="mt-10 flex flex-col sm:flex-row items-start gap-3">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-brand text-white px-7 py-3.5 text-sm font-bold hover:bg-brand/90 transition-all duration-200 active:scale-[0.97] shadow-lg shadow-black/15"
              >
                Solicita una cotización
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/trabaja-con-nosotros"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 text-white px-7 py-3.5 text-sm font-medium hover:bg-white/20 backdrop-blur-sm transition-all duration-200 active:scale-[0.97]"
              >
                Trabaja con nosotros
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Servicios ─── */
function Services() {
  return (
    <section id="servicios" className="py-28 bg-card">
      <div className="max-w-7xl mx-auto px-5">
        <ScrollReveal>
          <SectionHeading title="Servicios" subtitle="Explora las soluciones para cada zona de tu espacio físico." className="mb-16" />
        </ScrollReveal>

        <ScrollReveal>
          <ServicesBuilding />
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─── Estadísticas: cifras provisionales ─── */
function Statistics() {
  const stats = [
    { value: "40+", label: "Clientes", description: "Organizaciones que confían en nosotros" },
    { value: "2.500+", label: "Empleados", description: "Personas que hacen la diferencia cada día" },
    { value: "28", label: "Ciudades", description: "Presencia operativa y logística." },
  ];

  return (
    <section id="estadisticas" aria-labelledby="estadisticas-titulo" className="bg-[#405386] py-20 sm:py-28 text-white">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeading id="estadisticas-titulo" title="Eminser en cifras" subtitle="Más de 30 años de experiencia probada con cobertura nacional." inverse />
        <dl className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center px-5 text-center">
              <dt className="order-2 mt-4 text-lg font-semibold">{stat.label}</dt>
              <dd className="order-1 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight tabular-nums text-brand-highlight">{stat.value}</dd>
              <dd className="order-3 mt-2 max-w-56 text-sm leading-relaxed text-white/70">{stat.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─── Propuesta de valor ─── */
function ValueProposition() {
  const pillars = [
    {
      icon: Target,
      image: vpimage1,
      imageAlt: "Servicio de aseo en un espacio corporativo",
      imagePosition: "center",
      title: "Soluciones a su medida",
      description: "Contrate solo los servicios que sus instalaciones necesitan, a la medida de su presupuesto.",
    },
    {
      icon: ShieldCheck,
      image: vpimage2,
      imageAlt: "Profesional de aseo cuidando los detalles de las instalaciones",
      imagePosition: "right",
      title: "Tecnología",
      description: "Integramos tecnología, desde software hasta robótica, para elevar la calidad y la eficiencia de cada servicio.",
    },
    {
      icon: HeartHandshake,
      image: vpimage3,
      imageAlt: "Equipo de trabajo con uniformes de la empresa",
      imagePosition: "center",
      title: "Excelencia operativa",
      description: "Cada servicio opera con acuerdos de nivel de servicio (ANS) definidos según las necesidades de su operación y medidos con indicadores trazables, para garantizar altos estándares de calidad.",
    },
  ];

  return (
    <section id="nosotros" className="py-28 border-y border-border/40">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <SectionHeading title="Una operación óptima, ajustada a su presupuesto" subtitle="Tres pilares que nos hacen diferentes." className="mb-16" />
        </ScrollReveal>

        <div className="grid auto-rows-fr lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <ScrollReveal key={pillar.title} delay={(index + 1) * 80}>
              <div className="overflow-hidden rounded-2xl bg-card border border-border/60 h-full shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
                <img src={pillar.image} alt={pillar.imageAlt} width={1920} height={1088} loading="lazy" className="h-60 sm:h-72 w-full object-cover" style={{ objectPosition: pillar.imagePosition }} />
                <div className="p-8 xl:p-10">
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-5 shadow-lg shadow-primary/15">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">{pillar.title}</h3>
                <p className="text-muted-foreground leading-relaxed" style={{ textWrap: "pretty" }}>
                  {pillar.description}
                </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA final ─── */
function FinalCTA() {
  return (
    <section id="trabaja-con-nosotros" className="relative overflow-hidden py-28" style={{ background: "#405386" }}>
      <img
        src={heroBg}
        alt=""
        width={1920}
        height={1088}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, #405386, transparent, #405386)" }} />

      <div className="relative z-10 max-w-2xl mx-auto px-5 text-center">
        <ScrollReveal>
          <SectionHeading title="Trabaja con nosotros" subtitle="Conoce nuestras vacantes y encuentra tu próxima oportunidad." inverse />
          <Link
            to="/trabaja-con-nosotros"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/35 bg-brand text-white px-8 py-4 text-sm font-semibold hover:bg-brand/90 transition-all duration-200 active:scale-[0.97] shadow-lg shadow-black/15"
          >
            Trabaja con nosotros
            <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ─── Scroll reveal wrapper ─── */
function ScrollReveal({ children }: { children: React.ReactNode; delay?: number }) {
  return <>{children}</>;
}
