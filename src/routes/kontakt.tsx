import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/booking/InfoPage";

const linkClass = "text-lg text-foreground underline decoration-accent underline-offset-4 hover:text-accent";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt – Skärpa" },
      { name: "description", content: "Kontakta Skärpa knivsliperi i Kålltorp via e-post eller telefon." },
      { property: "og:title", content: "Kontakt – Skärpa" },
      { property: "og:description", content: "Kontakta Skärpa knivsliperi i Kålltorp via e-post eller telefon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ]
  }),
  component: () => (
    <InfoPage title="Kontakt">
      <div className="space-y-6">
        <p>Har du frågor om slipning, priser eller din bokning? Hör gärna av dig.</p>
        <dl className="glass space-y-5 rounded-[24px] border border-line p-6">
          <div>
            <dt className="eyebrow mb-1">Telefon</dt>
            <dd><a href="tel:+46790112029" className={linkClass}>+46 79 011 20 09</a></dd>
          </div>
          <div>
            <dt className="eyebrow mb-1">E-post</dt>
            <dd className="flex flex-col items-start gap-1">
              <a href="mailto:alexanderochson@gmail.com" className={linkClass}>alexanderochson@gmail.com</a>
              <a href="mailto:s103154@gmail.com" className={linkClass}>s103154@gmail.com</a>
            </dd>
          </div>
        </dl>
      </div>
    </InfoPage>
  ),
});
