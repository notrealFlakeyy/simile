import Image from 'next/image'
export const metadata = { title: 'Hälsa ur ett större perspektiv | Simile' }
export default function Page() {
  return (
    <>
      <section className="welcome">
        <Image
          src="/coast.webp"
          className="coast"
          alt=""
          fill
          priority
          unoptimized
        />
        <div className="site-width">
          <div>
            <h1>
              Att förstå.
              <br />
              Att lyssna.
              <br />
              <em>Att vara nyfiken.</em>
            </h1>
            <p>
              Jag tror att det börjar med att ge utrymme åt det vi ännu inte
              förstår. Hos Simile finns plats för frågor, samtal och
              individuella möten.
            </p>
            <a className="action" href="https://slotti.fi/booking/simillimum/">
              Boka ett besök
            </a>
          </div>
        </div>
      </section>
      <div className="site-width">
        <section className="profile">
          <div>
            <small>SÅ ARBETAR JAG</small>
            <h2>Varje människa är unik.</h2>
          </div>
          <div>
            <p>
              Hos Simile får du utrymme att berätta om din situation. Jag
              arbetar med homeopati och BICOM bioresonans och är nyfiken på hur
              kropp, tankar och erfarenheter samspelar.
            </p>
            <p>
              Vi börjar med att lyssna och utforska din situation. Tillsammans
              samtalar vi om möjliga nästa steg och vad du själv kan göra i
              vardagen.
            </p>
            <a href="/manniskor.html">Så går ett besök till</a>
          </div>
        </section>
      </div>
      <section className="paths">
        <div className="site-width">
          <small>SIMILE · MOTTAGNING OCH KUNSKAP</small>
          <a className="row" href="/manniskor.html">
            <h3>För människor</h3>
            <span>Homeopati och BICOM bioresonans.</span>
            <span>Läs mer</span>
          </a>
          <a className="row" href="/djur.html">
            <h3>För djur</h3>
            <span>Djurets historia och individuella behov i fokus.</span>
            <span>Läs mer</span>
          </a>
          <a className="row" href="/utbildning.html">
            <h3>Utbildningar & föreläsningar</h3>
            <span>Nyfikenhet som får utvecklas till förståelse.</span>
            <span>Läs mer</span>
          </a>
          <a className="row" href="/kunskap.html">
            <h3>Kunskapsbank</h3>
            <span>Tankar, frågor och fördjupning kring hälsa.</span>
            <span>Läs mer</span>
          </a>
        </div>
      </section>
      <section className="contact">
        <div className="site-width contact-content">
          <div>
            <h2>Du är varmt välkommen.</h2>
            <p>
              Har du frågor eller funderar du på ett besök? Hör gärna av dig.
            </p>
          </div>
          <a className="action" href="/kontakt.html">
            Ta kontakt
          </a>
        </div>
      </section>
    </>
  )
}
