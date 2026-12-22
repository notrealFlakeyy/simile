import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'

export function Header() {
  return (
    <header>
      <Container className="flex items-center justify-between py-5">
        <Logo />
        <Button href="https://slotti.fi/booking/simillimum/#/">Boka Här</Button>
      </Container>
    </header>
  )
}
