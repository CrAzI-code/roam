import {host} from './host'
import {nearbyPlace, propertyAmenity, stayLocation, blockedDateRange, seasonalRate} from './objects'
import {property} from './property'
import {stayPolicy} from './stayPolicy'

export const schemaTypes = [
  property,
  host,
  stayPolicy,
  stayLocation,
  nearbyPlace,
  propertyAmenity,
  blockedDateRange,
  seasonalRate,
]
