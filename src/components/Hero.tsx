import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
export function Hero() {
  return (
    <section className="welcome">
      <Container>
        <div>
          <Logo />
          <h1>
            Hälsa är en resa – <br />
            och du är <br />
            inte ensam
          </h1>
          <p>
            Känner du dig ur balans och längtar efter att må bättre? Ibland
            behöver kroppen och sinnet lite extra stöd för att hitta tillbaka
            till harmoni. På Simile ser vi hälsa som en helhet, där vi
            tillsammans utforskar vad just du behöver för att stärka ditt
            välbefinnande. Här får du en trygg plats att lyssna inåt, ta hand om
            dig själv och skapa de bästa förutsättningarna för långsiktig hälsa.
          </p>
          <Button href="https://slotti.fi/booking/simillimum/#/">
            Boka här
          </Button>
        </div>
      </Container>
    </section>
  )
}
