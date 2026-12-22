import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import Image from 'next/image'
import homeopati4 from '../images/logos/homeopati4.jpg'

export function Hero() {
  return (
    <Container className="welcome">
      <div>
        <h1>
          Hälsa är en resa – <em>och du är inte ensam</em>
        </h1>
        <p>
          Känner du dig ur balans och längtar efter att må bättre? Ibland
          behöver kroppen och sinnet lite extra stöd för att hitta tillbaka till
          harmoni. På Simile ser vi hälsa som en helhet, där vi tillsammans
          utforskar vad just du behöver för att stärka ditt välbefinnande. Här
          får du en trygg plats att lyssna inåt, ta hand om dig själv och skapa
          de bästa förutsättningarna för långsiktig hälsa.
        </p>
        <Button href="https://slotti.fi/booking/simillimum/#/">Boka här</Button>
      </div>
      <div className="consultation">
        <Image
          src={homeopati4}
          alt="Homeopati"
          priority
          sizes="(min-width: 900px) 46vw, 95vw"
        />
      </div>
    </Container>
  )
}
