import Image from 'next/image'
import simileLogo from '../images/logos/similelogo.png'

export function Logo({ className, ...props }: React.ComponentPropsWithoutRef<'img'>) {
  return (
    <Image
      src={simileLogo}
      alt="Simile Logo"
      width={150}
      height={150}
    />
  )
}
