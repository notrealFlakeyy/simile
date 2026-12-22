import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'

export function Footer() {
  return (
    <footer className="flex-none py-9">
      <Container className="flex flex-col items-center justify-between md:flex-row">
        <Logo />
        <p className="mt-6 text-base text-[#47635d] md:mt-0">
          Copyright &copy; {new Date().getFullYear()} Simile
        </p>
      </Container>
    </footer>
  )
}
