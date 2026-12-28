import { SectionHeading } from "@/components/SectionHeading";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import teamImage from "@/assets/social-impact.jpg";
import cleaningImage from "@/assets/hero-cleaning.jpg";
import hito1997 from "@/assets/hito-1997.jpg";
import hito1999 from "@/assets/hito-1999.jpeg";
import hito2010 from "@/assets/hito-2010.png";
import hito2014 from "@/assets/hito-2014.jpg";
import hito2023 from "@/assets/hito-2023.png";

// Años, hitos e imágenes de referencia pendientes de validación con Eminser.
const milestones = [
  { year: "1997", title: "El inicio de una vocación de servicio", description: "Todo gran proyecto empieza con alguien que se atreve a soñar y a construir. Así nació EMINSER, de la mano de sus fundadores, Armando Sandoval e Irene Ospino, un ejemplo de trabajo y disciplina. Ese legado ha hecho de EMINSER una empresa sólida y sostenible, que genera oportunidades reales para sus colaboradores, quienes construyen día a día esta historia y la suya propia.", image: hito1997 },
  { year: "1999", title: "Primer gran contrato", description: "Tiendas Makro nos eligió para atender sus operaciones a nivel nacional. Fue la primera gran prueba de nuestra capacidad para operar a gran escala con el mismo estándar de calidad en cada sede.", image: hito1999 },
  { year: "2010", title: "Calidad certificada", description: "Obtuvimos por primera vez la certificación ISO 9001, que respalda internacionalmente nuestro sistema de gestión de calidad. Desde entonces, cada servicio que prestamos sigue procesos estandarizados, medibles y en mejora continua.", image: hito2010 },
  { year: "2014", title: "Crecimiento exponencial", description: "Crecimiento exponencial. Con la llegada del Acuerdo Marco de Precios ampliamos nuestro portafolio y sumamos los servicios de jardinería y fumigación. Ese mismo año superamos los 2.000 colaboradores en todo el país, consolidándonos como una empresa lider en la industria. ", image: hito2014 },
  { year: "2023", title: "Sello de Innovación", description: "La Cámara de Comercio de Bogotá nos otorgó el Sello de Innovación, un reconocimiento a nuestra apuesta por estar a la vanguardia del sector. Seguimos impulsando la investigación y el desarrollo para ser pioneros en nuevas formas de prestar nuestros servicios.", image: hito2023 },
  { year: "Actualmente", title: "Hacia el facility management del futuro", description: "Junto con nuestros clientes desarrollamos un modelo de facility management que integra tecnologías IoT, robotica y analítica de datos. Queremos que cada decisión sobre sus instalaciones se tome con información en tiempo real y seguir siendo pioneros en la forma de cuidar y operar sus espacios.", image: cleaningImage },
];

export function CompanyHistory() {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", containScroll: false });
  const [selected, setSelected] = useState(0);
  const yearRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const syncSelection = useCallback(() => {
    if (api) setSelected(api.selectedScrollSnap());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    syncSelection();
    api.on("select", syncSelection);
    api.on("reInit", syncSelection);
    return () => { api.off("select", syncSelection); api.off("reInit", syncSelection); };
  }, [api, syncSelection]);

  useEffect(() => {
    const button = yearRefs.current[selected];
    if (button?.parentElement) {
      button.parentElement.scrollTo({ left: button.offsetLeft - button.parentElement.clientWidth / 2 + button.clientWidth / 2, behavior: "smooth" });
    }
  }, [selected]);

  return (
    <section id="historia" aria-labelledby="historia-title" className="bg-muted/40 py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <SectionHeading id="historia-title" title="Nuestra historia" subtitle="Los momentos que han marcado nuestro camino." />

        <div role="group" aria-label="Seleccionar año de la historia" className="relative mt-12 flex items-center gap-8 sm:gap-12 overflow-x-auto pb-6 border-b border-border">
          {milestones.map((milestone, index) => <button key={milestone.year} ref={(node) => { yearRefs.current[index] = node; }} type="button" aria-pressed={selected === index} aria-controls={`historia-${milestone.year}`} onClick={() => api?.scrollTo(index)} onKeyDown={(event) => {
            let next = index;
            if (event.key === "ArrowRight") next = Math.min(index + 1, milestones.length - 1);
            else if (event.key === "ArrowLeft") next = Math.max(index - 1, 0);
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = milestones.length - 1;
            else return;
            event.preventDefault(); api?.scrollTo(next); yearRefs.current[next]?.focus();
          }} className={`shrink-0 min-w-20 sm:min-w-24 h-14 sm:h-16 font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg ${selected === index ? "text-2xl sm:text-3xl text-primary underline underline-offset-8" : "text-xl sm:text-2xl text-muted-foreground hover:text-foreground"}`}>{milestone.year}</button>)}
        </div>

        <div ref={viewportRef} className="overflow-hidden mt-10" role="region" aria-roledescription="carrusel" aria-label="Hitos de nuestra historia">
          <div className="flex -ml-6 items-stretch touch-pan-y">
            {milestones.map((milestone, index) => <div key={milestone.year} className="min-w-0 shrink-0 grow-0 basis-full md:basis-1/2 lg:basis-1/3 pl-6 pt-4 pb-2" role="group" aria-label={`${index + 1} de ${milestones.length}: ${milestone.year}`}>
              <article id={`historia-${milestone.year}`} className={`h-full overflow-hidden rounded-3xl bg-card border transition-[transform,border-color] duration-300 motion-reduce:transition-none ${selected === index ? "-translate-y-3 border-primary" : "border-border/50"}`}>
                <div className="relative h-60 sm:h-64"><img src={milestone.image} alt="Imagen de referencia para la historia de Eminser" width={1920} height={1088} loading="lazy" className="h-full w-full object-cover" /><span className="absolute top-5 left-5 rounded-full bg-card px-4 py-2 text-sm font-bold">{milestone.year}</span></div>
                <div className="p-7 sm:p-8"><h3 className="text-2xl font-semibold tracking-tight">{milestone.title}</h3><p className="mt-5 text-muted-foreground leading-relaxed">{milestone.description}</p></div>
              </article>
            </div>)}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between gap-4">
          <p aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">{milestones[selected].year} · {selected + 1} de {milestones.length}</p>
          <div className="flex gap-3">
            <button type="button" aria-label="Hito anterior" disabled={selected === 0} onClick={() => api?.scrollPrev()} className="rounded-full border border-border bg-card p-3 disabled:opacity-30 hover:border-primary"><ArrowLeft className="size-5" /></button>
            <button type="button" aria-label="Hito siguiente" disabled={selected === milestones.length - 1} onClick={() => api?.scrollNext()} className="rounded-full border border-border bg-card p-3 disabled:opacity-30 hover:border-primary"><ArrowRight className="size-5" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
