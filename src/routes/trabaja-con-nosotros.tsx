import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { SectionHeading } from "@/components/SectionHeading";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { openOasisLink } from "@/lib/oasis";
import { CheckCircle2, Play } from "lucide-react";
import { SiteNavigation } from "@/components/SiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import cleaning from "@/assets/hero-cleaning-navy.png";
import team from "@/assets/social-impact.jpg";
import worker from "@/assets/careers-worker-navy.png";
import carousel1 from "@/assets/trabajaconnosotros-1.webp";
import carousel2 from "@/assets/trabajaconnosotros-2.jpg";
import carousel3 from "@/assets/trabajaconnosotros-3.webp";
import carousel4 from "@/assets/trabajaconnosotros-4.webp";
import carousel5 from "@/assets/trabajaconnosotros-5.png";
import nuestroperfil from "@/assets/nuestro-perfil.webp";

export const Route = createFileRoute("/trabaja-con-nosotros")({
  component: CareersPage,
  head: () => ({ meta: [{ title: "Eminser | Trabaja con nosotros" }, { name: "description", content: "Conoce los perfiles de Eminser y postula tu hoja de vida. Tu talento tiene un lugar en nuestro equipo." }] }),
});

const slides = [
  { image: carousel1, position: "50% 50%", alt: "Profesional de aseo con uniforme azul en un espacio corporativo", title: "¡Haz brillar tu talento!", description: "En Eminser, lo que sabes hacer puede convertirse en una nueva oportunidad." },
  { image: carousel2, position: "58% 50%", alt: "Equipo de servicios integrales compartiendo en su lugar de trabajo", title: "La esencia de EMINSER", description: "Nuestros colaboradores en el centro desde el día uno." },
  { image: carousel3, position: "50% 50%", alt: "Cultivando oportunidades", title: "Cultiva nuevas oportunidades.", description: "Desarrolla tu talento creando espacios que generan bienestar." },
  { image: carousel4, position: "55% 50%", alt: "Unete a la familia EMINSER ", title: "Unete a la familia EMINSER ", description: "Tu experiencia y tus ganas de aprender pueden abrir nuevos caminos." },
  { image: carousel5, position: "50% 50%", alt: "Aquí puedes aportar lo mejor de ti.", title: "Historias que inspiran", description: "Madres cabeza de hogar: voces silenciosas, historias que inspiran. " },
];
const vacancyGroups = [
  {
    company: "EMINSER",
    companyId: "900",
    roles: [
      { title: "Operario de aseo y cafetería", requirements: "6 meses de experiencia" },
      { title: "Operario de mantenimiento especializado", requirements: "Trabajo en alturas. 2 años de experiencia." },
      { title: "Todero básico", requirements: "Trabajo en alturas" },
      { title: "Jardinero", requirements: "1 año de experiencia" },
      { title: "Fumigador", requirements: "Curso en manejo integrado de plagas" },
      { title: "Operario de servicios especiales", requirements: "Curso en espacios confinados y trabajo en alturas" },
      { title: "Supervisor de aseo y mantenimiento", requirements: "2 años de experiencia" },
    ],
  },
  {
    company: "Unión Temporal",
    companyId: "903",
    roles: [
      { title: "Operario de aseo y cafetería", requirements: "6 meses de experiencia" },
      { title: "Operario de mantenimiento", requirements: "Trabajo en alturas" },
      { title: "Jardinero", requirements: "1 año de experiencia" },
      { title: "Supervisor de aseo", requirements: "2 años de experiencia" },
    ],
  },
];

function CareersHero() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update(); preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!api || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 2500);
    return () => window.clearInterval(timer);
  }, [api, hovered, focused, reducedMotion, selected]);
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update(); api.on("select", update); api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);
  return (
    <section aria-label="Trabaja con nosotros" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <Carousel setApi={setApi} opts={{ loop: true }} aria-label="Cinco imágenes para descubrir nuestro equipo">
        <CarouselContent className="ml-0">
          {slides.map((slide, index) => <CarouselItem key={slide.title} className="pl-0" aria-label={`Imagen ${index + 1} de 5`}><img src={slide.image} alt={slide.alt} width={1920} height={1088} loading={index === 0 ? "eager" : "lazy"} style={{ objectPosition: slide.position }} className="h-[min(650px,70svh)] min-h-[520px] sm:h-[max(760px,85svh)] lg:h-[max(780px,90svh)] w-full object-cover" /></CarouselItem>)}
        </CarouselContent>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-brand/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 max-w-7xl mx-auto px-5 sm:px-8 flex justify-end items-end pb-28 sm:items-center sm:pb-12">
          <div className="max-w-xl rounded-[2rem] rounded-bl-lg bg-white/95 p-7 sm:p-10 shadow-lg text-[#1c2546]">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand mb-4">Trabaja con nosotros</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">{slides[selected].title}</h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#58627a]">{slides[selected].description}</p>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-6 px-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1 rounded-full bg-white/95 px-3">
            {slides.map((slide, index) => <button key={slide.title} type="button" onClick={() => api?.scrollTo(index)} aria-label={`Ver foto ${index + 1}`} aria-pressed={selected === index} className="flex size-9 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-brand"><span className={`h-2 rounded-full ${selected === index ? "w-5 bg-brand" : "w-2 bg-brand/25"}`} /></button>)}
          </div>
        </div>
      </Carousel>
    </section>
  );
}

function StoryVideoButton({ title, light = false }: { title: string; light?: boolean }) {
  return (
    <div className="mt-auto pt-8 text-center">
      <Dialog>
        <DialogTrigger asChild>
          <button type="button" aria-label={`Ver video: ${title}`} className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-colors ${light ? "bg-white text-brand hover:bg-white/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}><Play aria-hidden="true" className="size-4" />Ver Video</button>
        </DialogTrigger>
        <DialogContent className="w-[calc(100%_-_2rem)] rounded-2xl">
          <DialogHeader><DialogTitle className="pr-6 leading-relaxed">{title}</DialogTitle><DialogDescription>El video de esta historia estará disponible próximamente.</DialogDescription></DialogHeader>
          <div className="flex aspect-video items-center justify-center rounded-xl bg-muted"><Play aria-hidden="true" className="size-12 text-primary" /></div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CareersPage() {
  const [applicationError, setApplicationError] = useState(false);
  const apply = (companyId: string) => {
    setApplicationError(false);
    openOasisLink("erpst", companyId, "resource").catch(() => setApplicationError(true));
  };
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNavigation />
      <main>
        <CareersHero />
        <section aria-labelledby="perfil-title" className="pt-16 pb-8 sm:pt-20 sm:pb-10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-2 overflow-hidden rounded-3xl bg-card border border-border/60">
              <div className="p-8 sm:p-12 lg:p-14 self-center">
                <SectionHeading id="perfil-title" title="Nuestro Perfil" subtitle="En EMINSER nuestros colaboradores se diferencian porque:" />
                <ul className="mt-7 space-y-4 text-muted-foreground">{["Buscamos la excelencia en lo que hacemos", "Somos emprendedores", "Empatizamos con el otro", "Trabajamos en equipo"].map((trait) => <li key={trait} className="flex gap-3"><CheckCircle2 className="size-5 mt-0.5 shrink-0 text-primary" aria-hidden="true" />{trait}</li>)}</ul>
              </div>
              <img src={nuestroperfil} alt="Imagen ilustrativa de un trabajador con uniforme azul y el pulgar arriba" width={1672} height={941} loading="lazy" className="h-full min-h-80 max-h-[620px] w-full object-cover object-right" />
            </div>
          </div>
        </section>

        <section id="vacantes" aria-labelledby="postulate-title" className="pt-10 pb-8 sm:pt-12 sm:pb-10 bg-muted/40">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading id="postulate-title" title="Postúlate" subtitle="Encuentra el cargo que mejor se ajuste a tu experiencia y comparte tu hoja de vida." className="mb-10" />
            {applicationError && <p role="alert" className="mb-6 text-center text-sm font-medium text-destructive">No pudimos abrir el formulario. Permite las ventanas emergentes e inténtalo de nuevo.</p>}
            <div className="space-y-12">
              {vacancyGroups.map((group) => (
                <div key={group.company}>
                  <h3 className="mb-5 text-2xl font-bold tracking-tight text-[#405386]">{group.company}</h3>
                  <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
                    {group.roles.map((role, index) => (
                      <article key={`${group.company}-${role.title}`} className={`p-6 sm:p-8 ${index > 0 ? "border-t border-border/60" : ""}`}>
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0">
                            <h4 className="text-lg sm:text-xl font-semibold tracking-tight text-primary">{role.title}</h4>
                            <div className="mt-3">
                              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Requisitos especiales</p>
                              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{role.requirements}</p>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                              <span>Colombia</span>
                              <span>Tiempo completo</span>
                            </div>
                          </div>
                          <button type="button" onClick={() => apply(group.companyId)} aria-label={`Postúlate como ${role.title} en ${group.company} (abre en otra pestaña)`} className="shrink-0 self-start rounded-xl bg-primary px-5 py-3 text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors sm:self-center">Postúlate acá</button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">Perfiles sujetos a disponibilidad.</p>
          </div>
        </section>

        <section aria-labelledby="historias-title" className="pt-10 pb-20 sm:pt-12 sm:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading id="historias-title" title="¡ Voces silenciosas, historias que Inspiran !" subtitle=" Colaboradores que encuentran nuevas oportunidades para crecer." className="mb-12" />
            <div className="space-y-8">
              <article className="grid md:grid-cols-2 overflow-hidden rounded-3xl bg-card border border-border/60">
                <img src={team} alt="Equipo de trabajo en una imagen de referencia" width={1280} height={960} loading="lazy" className="w-full h-full min-h-80 object-cover" />
                <div className="p-8 sm:p-12 flex flex-col h-full"><p className="text-sm text-primary font-semibold">Historia de ejemplo</p><h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight">Un nuevo comienzo, un equipo a tu lado</h3><p className="mt-6 text-muted-foreground leading-relaxed">Dar el primer paso en un nuevo trabajo puede despertar muchas preguntas. En esta historia imaginamos a una persona que encuentra en sus compañeros apoyo para aprender, confianza para preguntar y un lugar donde aportar sus habilidades.</p><p className="mt-4 text-muted-foreground leading-relaxed">Con cada jornada, las pequeñas experiencias se convierten en aprendizajes y en motivos para seguir creciendo.</p><StoryVideoButton title="Un nuevo comienzo, un equipo a tu lado" /></div>
              </article>
              <article className="grid md:grid-cols-2 overflow-hidden rounded-3xl bg-[#405386] text-white">
                <div className="p-8 sm:p-12 flex flex-col h-full order-2 md:order-1"><p className="text-sm text-white/80 font-semibold">Historia de ejemplo</p><h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight">Aprender para abrir nuevos caminos</h3><p className="mt-6 text-white/85 leading-relaxed">Este relato ilustrativo acompaña a alguien que descubre nuevas fortalezas al asumir los retos del día a día. La dedicación, la curiosidad y el trabajo en equipo le ayudan a mirar su futuro con nuevas posibilidades.</p><p className="mt-4 text-white/85 leading-relaxed">Una historia sobre el valor de aprender de otros y compartir lo que sabemos para avanzar juntos.</p><StoryVideoButton title="Aprender para abrir nuevos caminos" light /></div>
                <img src={cleaning} alt="Profesional de servicios en una imagen de referencia" width={1920} height={1088} loading="lazy" className="w-full h-full min-h-80 object-cover object-right order-1 md:order-2" />
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
