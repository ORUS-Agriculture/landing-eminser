import { SectionHeading } from "@/components/SectionHeading";
import politicaIntegralPdf from "@/assets/Pdf 01.pdf";
import politicaSocialPdf from "@/assets/Pdf 02.pdf";
import iso9001Pdf from "@/assets/Pdf 03 parte 1.pdf";
import iso14001Pdf from "@/assets/pdf 03 parte 2.pdf";
import iso45001Pdf from "@/assets/pdf 03 parte 3.pdf";
import policyImage from "@/assets/Imagen 23.webp";
import socialPolicyImage from "@/assets/Imagen 24.webp";
import isoSeal from "@/assets/Imagen 25.png";
import innovationSeal from "@/assets/Imagen 26.webp";

type Policy = {
  id: string;
  title: string;
  description: string;
  items?: { label: string; text: string }[];
  image: string;
  imageAlt: string;
  /** "cover": foto que llena el panel; "seal": sello pequeño centrado; por defecto, imagen completa con margen. */
  imageStyle?: "cover" | "seal";
  pdfs: { label: string; href: string }[];
};

const policies: Policy[] = [
  {
    id: "politica-integral",
    title: "Política integral",
    description:
      "La organización ofrece soluciones integrales en la prestación de los servicios de aseo, cafetería, mantenimiento y servicios especiales, a sus clientes internos, externos y partes interesadas. Para ello contamos con un equipo de trabajo profesional y especializado, comprometido con adoptar las mejores prácticas laborales, que garanticen proteger la seguridad y la salud de sus colaboradores, la protección del medio ambiente y la satisfacción del cliente, a través de herramientas, equipos, elementos, maquinaria e insumos de alta calidad, amigables con el medio ambiente para impactarlo positivamente.",
    image: policyImage,
    imageAlt: "Colaboradores de Eminser con distintos uniformes de trabajo",
    pdfs: [{ label: "Ver política integral", href: politicaIntegralPdf }],
  },
  {
    id: "responsabilidad-social",
    title: "Política de responsabilidad social",
    description:
      "Somos una empresa socialmente responsable que desde su actividad genera oportunidades reales de vida a las poblaciones más vulnerables con un concepto claro de inclusión y biodiversidad, que les permite tener una vida digna y acceder a una cobertura de seguridad social integral para el trabajador y su grupo familiar, utilizando siempre buenas prácticas que benefician e impactan positivamente a todos los actores involucrados.",
    image: socialPolicyImage,
    imageAlt: "Una pareja camina de la mano de su hijo pequeño en un parque",
    imageStyle: "cover",
    pdfs: [{ label: "Ver política de responsabilidad social", href: politicaSocialPdf }],
  },
  {
    id: "certificaciones-iso",
    title: "Certificaciones ISO",
    description:
      "Contamos con un Sistema Integrado de Gestión certificado bajo tres normas internacionales. Así garantizamos servicios de calidad, responsables con el medio ambiente y seguros para nuestros colaboradores y clientes.",
    items: [
      { label: "ISO 9001:2015 – Gestión de la calidad.", text: "Procesos estandarizados, medibles y en mejora continua para cumplir lo que prometemos en cada servicio." },
      { label: "ISO 14001:2015 – Gestión ambiental.", text: "Uso responsable de recursos, manejo adecuado de residuos y control del impacto ambiental de nuestra operación." },
      { label: "ISO 45001:2018 – Seguridad y salud en el trabajo.", text: "Prevención de riesgos y protección de la salud de nuestros colaboradores en cada instalación donde operamos." },
    ],
    image: isoSeal,
    imageAlt: "Sello de certificación de Bureau Veritas para las normas ISO 14001:2015, ISO 45001:2018 e ISO 9001:2015",
    imageStyle: "seal",
    pdfs: [
      { label: "Certificado ISO 9001", href: iso9001Pdf },
      { label: "Certificado ISO 14001", href: iso14001Pdf },
      { label: "Certificado ISO 45001", href: iso45001Pdf },
    ],
  },
  {
    id: "innovacion",
    title: "Innovación",
    description:
      "En EMINSER la innovación no es una idea suelta: es un sistema que funciona. Nuestro sistema de gestión de la innovación ya cuenta con el Sello de Buenas Prácticas, un reconocimiento a la forma en que identificamos oportunidades, probamos nuevas ideas y las convertimos en mejores servicios para nuestros clientes.",
    image: innovationSeal,
    imageAlt: "Mascota de innovación de Eminser: una bombilla sonriente con gafas",
    imageStyle: "seal",
    pdfs: [],
  },
];

export function CorporateResponsibility() {
  return (
    <section id="responsabilidad-corporativa" aria-labelledby="responsabilidad-title" className="py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <SectionHeading id="responsabilidad-title" title="Responsabilidad Corporativa" subtitle="Compromiso con las personas, la calidad y el entorno." className="mb-14" />

        <div className="space-y-6">
          {policies.map((policy, index) => {
            const alternate = index % 2 === 1;
            const cover = policy.imageStyle === "cover";
            const seal = policy.imageStyle === "seal";
            return (
              <article key={policy.id} className={`grid md:grid-cols-2 overflow-hidden rounded-3xl border border-border/60 text-foreground ${alternate ? "bg-[#f0f1f3]" : "bg-card"}`}>
                <div className={`flex items-center justify-center border-border/60 md:border-r ${cover ? "" : `p-6 sm:p-8 ${alternate ? "bg-black/[0.025]" : "bg-primary/5"}`}`}>
                  <img src={policy.image} alt={policy.imageAlt} loading="lazy" className={cover ? "h-full min-h-72 w-full object-cover" : seal ? "h-auto w-full max-w-md mix-blend-multiply" : "h-auto w-full object-contain"} />
                </div>
                <div className="flex flex-col items-start justify-center p-8 sm:p-10 lg:p-12">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">{policy.title}</h3>
                  <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-muted-foreground">{policy.description}</p>
                  {policy.items && (
                    <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-5 text-sm sm:text-base leading-relaxed text-muted-foreground marker:text-primary">
                      {policy.items.map((item) => <li key={item.label}><strong className="font-semibold text-foreground">{item.label}</strong> {item.text}</li>)}
                    </ul>
                  )}
                  {policy.pdfs.length > 0 && <div className="mt-7 flex flex-wrap gap-3">
                    {policy.pdfs.map((pdf) => (
                      <a key={pdf.label} href={pdf.href} target="_blank" rel="noopener noreferrer" aria-label={`${pdf.label} en PDF (abre en otra pestaña)`} className="inline-flex items-center justify-center rounded-xl border border-transparent bg-[#253572] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#253572]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">{pdf.label}</a>
                    ))}
                  </div>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
