import { Container } from '@/components/Container'

export function Contact() {
  return (
    <div id="contact" className="contact">
      <Container className="contact-content">
        <div>
          <h2>Kontakta mig!</h2>
          <p>
            Har du frågor eller vill du boka en tid? Tveka inte att kontakta
            mig. Jag ser fram emot att höra från dig!
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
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
      </Container>
    </div>
  )
}
