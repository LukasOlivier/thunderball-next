import Image from 'next/image'

export default function Logo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
      <Image src="/android-chrome-512x512.png" alt="" width={160} height={160} loading="eager" unoptimized />
      <h1 style={{ margin: 0 }}>Thunderball Beheerportaal</h1>
    </div>
  )
}
