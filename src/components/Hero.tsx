import { BackgroundImage } from '@/components/BackgroundImage'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import Image from 'next/image'
import homeopati1 from '../images/logos/homeopati1.jpg'

export function Hero() {
  return (
    <div className="relative py-20 sm:pt-36 sm:pb-24">
      <BackgroundImage className="-top-36 -bottom-14" />
      <Container className="relative">
        <div className="mx-auto max-w-2xl lg:max-w-4xl lg:px-12">
          <h1 className="font-display text-5xl font-bold tracking-tighter text-[#488b81] sm:text-7xl">
            <span className="sr-only"></span>Hälsa är en resa – och du är inte ensam
          </h1>
          <div className="mt-6 mb-6 space-y-6 font-display text-2xl tracking-tight text-slate-700 ">
            <p>
              Känner du dig ur balans och längtar efter att må bättre? Ibland behöver kroppen och sinnet lite extra stöd för att hitta tillbaka till harmoni. På Simile ser vi hälsa som en helhet, där vi tillsammans utforskar vad just du behöver för att stärka ditt välbefinnande. Här får du en trygg plats att lyssna inåt, ta hand om dig själv och skapa de bästa förutsättningarna för långsiktig hälsa.
            </p>
          </div>
          
            <Image src={homeopati1} alt="Homeopati" />
          <div className='mt-10 flex justify-center'>
          <Button href="https://slotti.fi/booking/simillimum/#/">
            Boka här
          </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}