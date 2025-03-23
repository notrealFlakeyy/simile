// components/ContactSection.tsx
import { Container } from '@/components/Container';

export function Contact() {
  return (
    <div className="bg-[#488b81] py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-medium tracking-tighter text-white sm:text-5xl">
            Kontakta mig!
          </h2>
          <p className="mt-4 text-lg text-slate-100">
            Har du frågor eller vill du boka en tid? Tveka inte att kontakta mig. Jag ser fram emot att höra från dig!
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="mailto:catharina@simile.fi"
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-lg font-medium text-[#488b81] shadow-sm hover:bg-slate-50 transition-colors"
            >
              Maila mig
            </a>
            <a
              href="https://slotti.fi/booking/simillimum/#/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-transparent px-6 py-3 text-lg font-medium text-white ring-1 ring-white hover:bg-white hover:text-[#488b81] transition-colors"
            >
              Boka nu
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}