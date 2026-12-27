import config from '@payload-config'
import { getPayload } from 'payload'

export async function getSite() {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site', depth: 1 })
}

export async function getSponsors() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'sponsors', depth: 1, limit: 100, sort: '_order' })
  return docs
}
