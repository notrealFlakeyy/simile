import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'

export function Footer() {
  return (
    <footer className="flex-none py-9">
      <Container className="flex flex-row-reverse items-center justify-between">
        <Logo />
        <p className="text-sm">
          Copyright &copy; {new Date().getFullYear()} Simile
        </p>
      </Container>
    </footer>
  )
}
