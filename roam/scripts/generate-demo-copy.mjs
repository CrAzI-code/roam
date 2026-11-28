import {createClient} from '@sanity/client'
import {readFile, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import path from 'node:path'

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const seedPath = path.join(scriptDirectory, '..', 'seed-data', 'demo-content.json')
const outputPath = path.join(scriptDirectory, '..', 'seed-data', 'generated-demo-copy.json')
const amenityLabels = {
  airConditioning: 'Air conditioning',
  bayView: 'Bay view',
  beachAccess: 'Beach access',
  bikes: 'Bikes',
  desertView: 'Desert view',
  firePit: 'Fire pit',
  fireplace: 'Fireplace',
  forestView: 'Forest view',
  freeParking: 'Free parking',
  garden: 'Garden',
  hikingTrails: 'Hiking trails',
  hotTub: 'Hot tub',
  kitchen: 'Kitchen',
  lakeAccess: 'Lake access',
  mountainView: 'Mountain view',
  oceanView: 'Ocean view',
  outdoorDining: 'Outdoor dining',
  outdoorShower: 'Outdoor shower',
  pool: 'Pool',
  privatePatio: 'Private patio',
  riverView: 'River view',
  skiAccess: 'Ski access',
  subwayAccess: 'Subway nearby',
  walkableArea: 'Walkable neighborhood',
  washerDryer: 'Washer and dryer',
  wifi: 'Wi-Fi',
  workspace: 'Workspace',
}
const amenityGroups = {
  airConditioning: 'comfort',
  bayView: 'location',
  beachAccess: 'location',
  bikes: 'outdoor',
  desertView: 'location',
  firePit: 'outdoor',
  fireplace: 'comfort',
  forestView: 'location',
  freeParking: 'essentials',
  garden: 'outdoor',
  hikingTrails: 'location',
  hotTub: 'outdoor',
  kitchen: 'essentials',
  lakeAccess: 'location',
  mountainView: 'location',
  oceanView: 'location',
  outdoorDining: 'outdoor',
  outdoorShower: 'outdoor',
  pool: 'outdoor',
  privatePatio: 'outdoor',
  riverView: 'location',
  skiAccess: 'location',
  subwayAccess: 'location',
  walkableArea: 'location',
  washerDryer: 'essentials',
  wifi: 'essentials',
  workspace: 'work',
}

function requiredEnvironmentValue(name) {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Set ${name} in the local environment before generating copy.`)
  }
  return value
}

function isCompleteCopy(copy) {
  return (
    typeof copy?.tagline === 'string' &&
    typeof copy.description === 'string' &&
    copy.description.length >= 80 &&
    typeof copy.surroundingsDescription === 'string'
  )
}

async function loadExistingCopy() {
  try {
    return JSON.parse(await readFile(outputPath, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return {seedVersion: 1, properties: {}}
    throw error
  }
}

function buildInitialValues(stay) {
  return {
    name: stay.name,
    slug: {_type: 'slug', current: stay.slug},
    propertyType: stay.propertyType,
    nightlyRate: stay.nightlyRate,
    maxGuests: stay.maxGuests,
    bedrooms: stay.bedrooms,
    beds: stay.beds,
    bathrooms: stay.bathrooms,
    petFriendly: stay.petFriendly,
    location: {
      _type: 'stayLocation',
      city: stay.location.city,
      region: stay.location.region,
      country: stay.location.country,
      neighborhood: stay.location.neighborhood,
    },
    amenities: stay.amenities.map((code) => {
      const label = amenityLabels[code]
      const group = amenityGroups[code]
      if (!label || !group) throw new Error(`Unknown amenity code: ${code}`)
      return {_type: 'propertyAmenity', code, label, group}
    }),
  }
}

async function main() {
  const seed = JSON.parse(await readFile(seedPath, 'utf8'))
  const schemaId = requiredEnvironmentValue('SANITY_SCHEMA_ID')
  const token = requiredEnvironmentValue('SANITY_WRITE_TOKEN')
  const client = createClient({
    projectId: seed.projectId,
    dataset: seed.dataset,
    apiVersion: '2025-02-19',
    token,
  })
  const output = await loadExistingCopy()
  let generated = 0

  for (const stay of seed.stays) {
    if (isCompleteCopy(output.properties[stay.seedKey])) continue

    const facts = {
      name: stay.name,
      propertyType: stay.propertyType,
      location: stay.location,
      maxGuests: stay.maxGuests,
      bedrooms: stay.bedrooms,
      beds: stay.beds,
      bathrooms: stay.bathrooms,
      petFriendly: stay.petFriendly,
      amenities: stay.amenities.map((code) => amenityLabels[code]),
      context: stay.copyContext,
    }
    const result = await client.agent.action.generate({
      schemaId,
      targetDocument: {
        operation: 'create',
        _type: 'property',
        initialValues: buildInitialValues(stay),
      },
      noWrite: true,
      instruction:
        'Write original, concise vacation-rental listing copy using only the facts in $facts. ' +
        'Return a warm, specific tagline under 120 characters, a natural-language property description ' +
        'of 80 to 140 words, and a surroundings description of 35 to 70 words. Do not invent features, ' +
        'distances, services, policies, views, or claims about ratings or reviews. Do not claim the fictional ' +
        'demo stay is actually available or bookable. Keep quiet or secluded qualities in descriptive prose, ' +
        'not as filter labels.',
      instructionParams: {facts: JSON.stringify(facts)},
      target: {include: ['tagline', 'description', 'surroundingsDescription']},
    })

    const copy = {
      tagline: result.tagline,
      description: result.description,
      surroundingsDescription: result.surroundingsDescription,
    }
    if (!isCompleteCopy(copy) || copy.tagline.length > 120) {
      throw new Error(`Agent Actions returned incomplete copy for ${stay.seedKey}.`)
    }

    output.properties[stay.seedKey] = copy
    await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, 'utf8')
    generated += 1
  }

  console.log(`Generated copy for ${generated} stays; ${seed.stays.length} seed records are ready.`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
