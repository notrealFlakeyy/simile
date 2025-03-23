'use client';

import homeopati6 from '../images/logos/homeopati6.jpg'
import { Container } from '@/components/Container';
import Image from 'next/image';

export function AboutMe() {
  return (
    <section id="about-me" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-4xl lg:px-8">
          <div className="flex flex-col items-center gap-10 sm:flex-row sm:items-start">
            {/* Image on the left */}
            <div className="flex-shrink-0 w-70">
              <Image src="" alt="Homeopati" />
            </div>

            {/* Text on the right */}
            <div className="flex-1">
              <h2 className="font-display text-4xl font-medium tracking-tighter text-[#488b81] sm:text-5xl">
                Om mig
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-700">
              Jag heter Catharina Svens och har alltid varit nyfiken på hur vi fungerar – både fysiskt, mentalt, emotionellt och andligt.
              Min egen erfarenhet av hur allergier kan påverka en hel familj ledde mig in på en väg där jag ville förstå mer om hälsa ur ett helhetsperspektiv. Det har lett till utbildningar inom homeopati, djurhomeopati, BICOM bioresonans och stresshantering, samt vidare studier inom psykologi, EFT och kinesiologi. Jag är fortfarande nyfiken och efter snart 15 år som terapeut vill jag fortfarande ta reda på hur det står till med såväl människor som djur.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
              För mig handlar hälsa om mer än att bara lindra symptom – det handlar om att skapa förutsättningar för välmående på riktigt. Jag tror på kroppens egen förmåga att återställa balans när den får rätt stöd, och jag ser mitt arbete som ett samarbete där vi tillsammans utforskar vad just du behöver. Men hälsa ska inte bara vara allvar – livet är till för att levas, inte bara genomlevas.

Jag strävar efter att möta varje kund med professionalism, värme och en dos humor, för jag vet att skratt ofta är en lika viktig del av välmående som allt annat. Varmt välkommen till Simile – jag ser fram emot att få vara en del av din hälsoresa!
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}