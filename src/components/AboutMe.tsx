import homeopati6 from '../images/logos/homeopati6.jpg'
import { Container } from '@/components/Container'
import Image from 'next/image'

export function AboutMe() {
  return (
    <section id="about-me">
      <Container className="profile">
        <Image
          src={homeopati6}
          alt="Homeopati"
          sizes="(min-width: 900px) 36vw, 95vw"
        />
        <div>
          <h2>Om mig</h2>
          <p>
            Jag heter Catharina Svens och har alltid varit nyfiken på hur vi
            fungerar – både fysiskt, mentalt, emotionellt och andligt. Min egen
            erfarenhet av hur allergier kan påverka en hel familj ledde mig in
            på en väg där jag ville förstå mer om hälsa ur ett
            helhetsperspektiv. Det har lett till utbildningar inom homeopati,
            djurhomeopati, BICOM bioresonans och stresshantering, samt vidare
            studier inom psykologi, EFT och kinesiologi. Jag är fortfarande
            nyfiken och efter snart 15 år som terapeut vill jag fortfarande ta
            reda på hur det står till med såväl människor som djur.
          </p>
          <p>
            För mig handlar hälsa om mer än att bara lindra symptom – det
            handlar om att skapa förutsättningar för välmående på riktigt. Jag
            tror på kroppens egen förmåga att återställa balans när den får rätt
            stöd, och jag ser mitt arbete som ett samarbete där vi tillsammans
            utforskar vad just du behöver. Men hälsa ska inte bara vara allvar –
            livet är till för att levas, inte bara genomlevas. Jag strävar efter
            att möta varje kund med professionalism, värme och en dos humor, för
            jag vet att skratt ofta är en lika viktig del av välmående som allt
            annat. Varmt välkommen till Simile – jag ser fram emot att få vara
            en del av din hälsoresa!
          </p>
        </div>
      </Container>
    </section>
  )
}
