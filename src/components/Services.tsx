'use client';

import Image from 'next/image';
import { Container } from '@/components/Container';

// Import images from the folder
import homeopati2 from '@/images/logos/homeopati2.jpg';
import homeopati4 from '@/images/logos/homeopati4.jpg';

const services = [
  {
    id: 1,
    title: 'Homeopati',
    description:
      'Homeopati är ett naturligt och holistiskt system av medicin som har praktiserats i över två århundraden. Det bygger på principen om “liknande bör botas med liknande”, vilket innebär att ett ämne som kan orsaka symptom hos en frisk person också kan stimulera kroppens medfödda läkningssvar för att lindra samma symptom hos en person som mår dåligt.',
    image: "", // Use imported image
  },
  {
    id: 2,
    title: 'Holistisk hälsa',
    description:
      'Holistisk hälsa innebär att hela personen ses som en enhet, där alla “komponenter” behövs för att funktionen ska vara optimal, dvs. frisk. Som holistisk terapeut tar vi de fysiska, psykiska och emotionella aspekterna i beaktande gällande den typ av behandling som väljs och som gör varje behandling individuellt anpassad. Detta tillvägagångssätt syftar till att läka grundorsakerna till hälsoproblem snarare än att bara behandla symptom.',
    image: "", // Use imported image
  },
  {
    id: 3,
    title: 'Bicom Bioresonansterapi',
    description:
      'Bioresonans är en biofysisk metod för att diagnostisera och behandla patienter. Liksom akupunktur och homeopati är det en form av komplementär medicin och är användbar för att komplettera konventionell medicin. Bicom bioresonans är ett komplement och användare utbildas i Norden och världen över i samarbete med konventionell medicin och andra behandlingsmetoder. Vår rekommendation och intention är alltid samarbete för patientens bästa.',
    image: "" // Use imported image
  },
  {
    id: 4,
    title: 'Konsultation och behandling',
    description:
      'Om du är intresserad av att utforska fördelarna med homeopati och bioresonans finns vi här för att guida dig. Under en konsultation tar vi oss tid att förstå dina unika hälsoproblem och skapa en skräddarsydd behandlingsplan för att stödja din resa mot välbefinnande, oberoende om det gäller dig själv eller ditt husdjur.',
    image: "" // Use imported image
  },
  {
    id: 5,
    title: 'Återfå balansen på ett sunt sätt med hjälp av homeopati',
    description:
      'De behandlingsmetoder som används är noggrant utvalda för att ta itu med grundorsakerna till dina hälsoproblem. Detta holistiska tillvägagångssätt syftar till att återställa balansen i din kropp och själ, vilket alltid främjar välbefinnande. Ibland får vi ha tålamod inför de utmaningar som kroppen, känslorna eller själen bjuder på, men vi jobbar alltid med varandra, men de förutsättningar som finns.',
    image: "" // Use imported image
  },
  {
    id: 6,
    title: 'Homeopati för djur',
    description:
      'Alla djur är unika individer, var och en med sina egna hälsobehov. Vi är utbildade i att skräddarsy behandlingen för ditt djurs specifika förutsättningar, för att säkerställa bästa möjliga resultat. Små djur är välkomna till mottagningen enligt överenskommelse. Till större djur görs hembesök och likadant för de hundar och katter som mår dåligt av att transporteras. Ta kontakt för närmare information.',
    image: "" // Use imported image
  },
];

export function Services() {
  return (
    <section id="services" aria-label="Services" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-4xl lg:px-8">
          <h2 className="font-display text-4xl font-medium tracking-tighter text-[#488b81] sm:text-5xl">
            Mina tjänster
          </h2>
          <p className="mt-4 text-lg text-slate-700">
            Jag erbjuder ett brett sortiment av tjänster för att stödja din hälsa och välbefinnande. Välj den som passar dig bäst och låt oss tillsammans skapa en plan för att stärka din hälsa.
          </p>

          {/* Services Grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.id} className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-white">
                {/* Unique Image */}
                <div className="flex-shrink-0">
                  <Image
                    src={service.image} // Use imported image
                    alt={service.title}
                    width={400} // Adjust width as needed
                    height={250} // Adjust height as needed
                    className="w-full h-48 object-cover" // Ensure the image covers the area
                  />
                </div>

                {/* Text Content */}
                <div className="flex-1 p-6">
                  <h3 className="text-xl font-semibold tracking-tight text-blue-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base text-slate-700">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}