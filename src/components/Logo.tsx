import Image from 'next/image'
import simileLogo from '../images/logos/similelogo.png'

export function Logo() {
  return <Image src={simileLogo} alt="Simile Logo" className="wordmark" />
}
