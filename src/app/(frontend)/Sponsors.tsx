import { getSponsors } from './data'

export default async function Sponsors() {
  const sponsors = await getSponsors()
  return (
    <section className="mx-auto w-full max-w-screen-xl px-4 py-24">
      <h2 className="mb-6 text-3xl font-bold text-primary md:text-4xl">Met dank aan onze sponsors!</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {sponsors.map((s: any) => (
          <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
            <img src={s.logo?.url} alt={s.name} className="max-h-24 object-contain sm:max-h-32" />
          </a>
        ))}
      </div>
    </section>
  )
}
