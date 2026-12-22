import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

export function Header() {
  return (
    <header>
      <Container>
        <nav>
          <a href="#about-me">Om mig</a>
          <a href="#services">Mina tjänster</a>
          <a href="#contact">Kontakta mig!</a>
          <Button href="https://slotti.fi/booking/simillimum/#/">
            Boka Här
          </Button>
        </nav>
      </Container>
    </header>
  )
}
