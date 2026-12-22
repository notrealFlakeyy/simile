// components/ContactSection.tsx
import { Container } from '@/components/Container'

export function Contact() {
  return (
    <div className="contact py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-white">Kontakta mig!</h2>
          <p className="mt-4 text-lg text-slate-100">
            Har du frågor eller vill du boka en tid? Tveka inte att kontakta
            mig. Jag ser fram emot att höra från dig!
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href="mailto:catharina@simile.fi" className="action">
              Maila mig
            </a>
            <a
              href="https://slotti.fi/booking/simillimum/#/"
              target="_blank"
              rel="noopener noreferrer"
              className="action"
            >
              Boka nu
            </a>
          </div>
        </div>
      </Container>
    </div>
  )
}
