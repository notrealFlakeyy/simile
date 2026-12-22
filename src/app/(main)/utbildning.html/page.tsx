export const metadata = { title: 'Utbildningar och föreläsningar | Simile' }
export default function Page() {
  return (
    <>
      <article className="reading site-width">
        <div className="chapter">
          <small>UTBILDNINGAR OCH FÖRELÄSNINGAR</small>
          <h1>Nyfikenhet som får växa.</h1>
        </div>
        <div className="prose">
          <p>
            Här får nyfikenheten ta plats. Du kan börja med en artikel, stanna
            upp vid en fråga och småningom fördjupa dig i ett ämne som
            intresserar dig. Simile utvecklar utbildningar för både nyfikna och
            yrkesverksamma terapeuter.
          </p>
          <a className="row" href="/kunskap.html">
            <h3>Läs och upptäck</h3>
            <span>
              Fritt tillgängliga artiklar om homeopati, hälsa och olika
              perspektiv på kroppens funktioner.
            </span>
            <span>Till artiklarna</span>
          </a>
          <a className="row" href="#webbkurser">
            <h3>Lär och fördjupa</h3>
            <span>Kommande webbkurser på olika nivåer, i din egen takt.</span>
            <span>Om webbkurserna</span>
          </a>
          <a className="row" href="#forelasningar">
            <h3>Föreläsningar</h3>
            <span>
              För föreningar, arbetsplatser, grupper och yrkesverksamma
              terapeuter.
            </span>
            <span>Läs mer</span>
          </a>
          <small>UNDER UTVECKLING</small>
          <h2 id="webbkurser">Webbkurser i din egen takt</h2>
          <p>
            Jag utvecklar kurser med framför allt homeopatin som utgångspunkt.
            Tanken är att kombinera texter, kortare inspelade föreläsningar,
            exempel och reflektionsfrågor.
          </p>
          <p>
            När kurserna är färdiga hittar du information om innehåll,
            förkunskaper och hur du får tillgång till dem här.
          </p>
          <h3>För dig som är nyfiken</h3>
          <p>
            Introduktioner till homeopatins traditionella begrepp och hur man
            kan observera och beskriva symtom.
          </p>
          <h3>För dig som är terapeut</h3>
          <p>
            Fördjupning i homeopatins traditionella litteratur och begrepp,
            samtal och reflektion kring terapeutiskt arbete.
          </p>
          <p>
            Kurserna är under utveckling och ger inte behörighet att utöva ett
            reglerat vårdyrke. Under tiden är du varmt välkommen att{' '}
            <a href="/kunskap.html">utforska kunskapsbanken</a>.
          </p>
          <h2 id="forelasningar">Föreläsningar</h2>
          <p>
            Föreläsningarna ger utrymme för frågor, reflektion och fördjupning.
            Ämnen kan till exempel vara homeopati, kroppens samspel eller
            kvinnans hormonella livsfaser. Upplägget anpassas efter gruppens
            intresse och förkunskaper.
          </p>
          <p>
            Vill du diskutera ett föredrag eller en utbildning för din förening,
            arbetsplats eller terapeutgrupp?
          </p>
          <p>
            <a
              className="action"
              href="mailto:catharina@simile.fi?subject=Förfrågan%20om%20föreläsning"
            >
              Hör gärna av dig
            </a>
          </p>
        </div>
      </article>
    </>
  )
}
