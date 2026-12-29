import { SectionHeading } from "@/components/SectionHeading";
import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Service, ServiceCategory } from "@/data/services";

function QuoteLink({ service }: { service: Service }) {
  return <Link to="/contacto" className="inline-flex items-center justify-center rounded-lg bg-foreground text-background px-4 py-3 text-sm font-semibold hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" aria-label={`Solicita una cotización de ${service.title}`}>Solicita una cotización</Link>;
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex flex-col h-full">
      <img src={service.image} alt={service.alt} width={1000} height={640} loading="lazy" style={{ objectPosition: service.imagePosition }} className="w-full aspect-[16/10] rounded-xl object-cover" />
      <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{service.title}</h3>
      <p className="mt-3 mb-6 text-base text-muted-foreground leading-relaxed">{service.description}</p>
      <div className="mt-auto flex flex-col items-start gap-3">
        <QuoteLink service={service} />
        <Dialog>
          <DialogTrigger asChild><button type="button" className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold hover:bg-muted transition-colors" aria-label={`Más información sobre ${service.title}`}>Más información</button></DialogTrigger>
          <DialogContent className="w-[calc(100%_-_2rem)] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl p-6 sm:p-8">
            <DialogHeader className="pr-6 text-left">
              <DialogTitle className="text-2xl sm:text-3xl leading-tight">{service.title}</DialogTitle>
              <DialogDescription className="pt-3 text-base leading-relaxed">{service.description}</DialogDescription>
            </DialogHeader>
            <img src={service.image} alt={service.alt} width={1000} height={640} style={{ objectPosition: service.imagePosition }} className="w-full h-48 sm:h-64 rounded-xl object-cover" />
            <p className="text-base leading-relaxed text-muted-foreground">{service.details}</p>
            <div><h4 className="text-lg font-semibold mb-3">{service.scopeTitle ?? "¿Cómo te acompañamos?"}</h4><ul className="list-disc pl-5 space-y-2 text-muted-foreground">{service.scope.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <p className="text-sm text-muted-foreground">El alcance, la frecuencia y los recursos se definen según la evaluación y la cotización de tu servicio.</p>
            <div className="pt-2"><QuoteLink service={service} /></div>
          </DialogContent>
        </Dialog>
      </div>
    </article>
  );
}

export function ServiceCategorySection({ category, alternate }: { category: ServiceCategory; alternate: boolean }) {
  return (
    <section id={category.id} aria-labelledby={`${category.id}-title`} className={`scroll-mt-6 py-16 sm:py-20 ${alternate ? "bg-muted/40" : "bg-background"}`}>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <SectionHeading id={`${category.id}-title`} title={category.title} subtitle={category.description} className="mb-10" />
        {/* Todas las fichas visibles; las filas incompletas quedan alineadas a la izquierda. */}
        <ul aria-label={`Servicios de ${category.title}`} className="flex flex-wrap gap-6">
          {category.services.map((service) => <li key={service.id} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"><ServiceCard service={service} /></li>)}
        </ul>
      </div>
    </section>
  );
}
