export const metadata = { title: 'Kontakt | Simile' }
export default function Page() {
  return (
    <>
      <article className="reading site-width">
        <div className="chapter">
          <small>KONTAKT</small>
          <h1>Välkommen att höra av dig.</h1>
        </div>
        <div className="prose">
          <p>
            Har du frågor om en konsultation, utbildning eller ett samarbete? Du
            är varmt välkommen att kontakta mig.
          </p>
          <p>
            <a href="tel:+358503678187">050 367 8187</a>
          </p>
          <p>
            <a href="mailto:catharina@simile.fi">catharina@simile.fi</a>
          </p>
          <p>
            <a className="action" href="https://slotti.fi/booking/simillimum/">
              Boka tid via Slotti
            </a>
          </p>
          <h2>Mottagningen</h2>
          <p>Topeliusesplanaden 4</p>
          <p>66900 Nykarleby, Finland</p>
          <p>
            <a href="https://www.google.com/maps/search/?api=1&query=Topeliusesplanaden+4+66900+Nykarleby">
              Öppna vägbeskrivning
            </a>
          </p>
          <p>
            <a href="https://facebook.com/simillimum1">Facebook</a>
          </p>
          <p>
            <a href="https://instagram.com/similefriskvard/">Instagram</a>
          </p>
        </div>
      </article>
    </>
  )
}
