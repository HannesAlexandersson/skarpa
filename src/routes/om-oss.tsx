import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/booking/InfoPage";

export const Route = createFileRoute("/om-oss")({
  head: () => ({
    meta: [
      { title: "Om oss – Skärpa" },
      { name: "description", content: "Skärpa knivsliperi i Kålltorp drivs av Hannes Alexandersson, som slipar varje kniv för hand." },
      { property: "og:title", content: "Om oss – Skärpa" },
      { property: "og:description", content: "Skärpa knivsliperi i Kålltorp drivs av Hannes Alexandersson, som slipar varje kniv för hand." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ]
  }),
  component: () => (
    <InfoPage title="Om oss">
      <div className="space-y-8 leading-relaxed">
        <section className="space-y-4">
          <p>
            Skärpa knivsliperi är ett lokalt företag i Kålltorp, grundat och drivet av mig, Hannes Alexandersson. Kärleken till hantverket kommer av årtionden av passionerat samlande och hantering av knivar och svärd.
          </p>
          <p>
            En naturlig del av  allt samlande är att lära sig ta hand om det man samlar på. Att hantera, lagra och vårda. Skärpa använder inga maskiner som bandslipar eller poleringsapparater, all slipning sker för hand, med våtstenar. Det ger mig möjligheten att verkligen säkerställa att varje kniv får den uppmärksamheten som behövs för bästa resultat.
          </p>
          <p>
            Ni känner säkert till talesättet ”Om man arbetar med det man älskar behöver man inte jobba en enda dag i sitt liv”? Det är den verkligheten vi som jobbar här på Skärpa knivsliperi lever i.
          </p>
        </section>
        <section className="space-y-4">
          <h2 className="font-serif text-3xl text-foreground">Hur det går till</h2>
          <p>
            Vi slipar alltid alla knivar för hand. Det ger mig möjlighet att på nära håll se vad varje enskild kniv behöver. Jag har många olika slipstenar, från riktigt grova (under 300 i kornstorlek) till superfina (över 18 000).
          </p>
          <p>
            Beroende på stål och knivtyp väljer jag rätt sten, och jag avslutar alltid slipningen med ett skärpstål (”honing rod”) som riktar upp de mikroskopiska ”tänderna” på eggen så att de ligger i linje. Självklart använder vi även proffesionell läder strygel för varje kniv.
          </p>
          <p>
            Just nu har jag inte tillgång till någon bandslip och kan därför inte erbjuda bandslipning eller rostbehandling. När jag har skaffat en ny bandslipmaskin kommer jag att lägga till en sektion på hemsidan under ”Restaurering”. Med en bandslip kommer jag att kunna erbjuda tjänster som rostbehandling, maskinell slipning och framför allt återställning av avbrutna spetsar.
          </p>
        </section>
      </div>
    </InfoPage>
  ),
});
