import { Library } from '@/components/Library'
export const metadata = { title: 'Kunskapsbank | Simile' }
export default function Page() {
  return (
    <div className="site-width directory">
      <div className="reading intro">
        <small>SIMILES KUNSKAPSBANK</small>
        <h1>Det finns alltid mer att upptäcka.</h1>
        <p>
          Här samlar jag texter om homeopati, kroppens funktioner och de frågor
          som väcker min nyfikenhet. Läs i din egen takt, oavsett om du just har
          börjat utforska ämnet eller arbetar som terapeut. Texterna är allmän
          information och skiljer mellan traditionella synsätt och medicinsk
          kunskap.
        </p>
      </div>
      <Library />
      <p>
        Kunskapsbanken växer med nya texter. För dig som vill fördjupa dig
        ytterligare utvecklar jag också{' '}
        <a href="/utbildning.html">webbkurser och föreläsningar</a>.
      </p>
    </div>
  )
}
