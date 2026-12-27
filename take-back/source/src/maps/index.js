// The four slices, in the order they are played.
import * as checkpoint from './checkpoint.js'
import * as block from './block.js'
import * as wards from './wards.js'
import * as hospital from './hospital.js'
import * as house from './house.js'
import * as road from './road.js'
import * as city from './city.js'
import * as basement from './basement.js'
import * as docks from './docks.js'
import * as hollow from './hollow.js'
import * as airfield from './airfield.js'
const thumbs = import.meta.glob('../../thumbs/*.jpg', { query: '?url', import: 'default', eager: true })
const entry = (k, mod) => ({ ...mod.meta, build: mod.build, thumb: thumbs['../../thumbs/' + k + '.jpg'] })
export const MAPS = {
  checkpoint: entry('checkpoint', checkpoint),
  block: entry('block', block),
  wards: entry('wards', wards),
  hospital: entry('hospital', hospital),
  house: entry('house', house),   // Chapter 1 only (hidden from the map cards)
  road: entry('road', road),      // Chapter 2 only
  city: entry('city', city),      // Chapter 3 only
  basement: entry('basement', basement),   // Chapter 2 only
  docks: entry('docks', docks),            // Chapter 2 only
  hollow: entry('hollow', hollow),         // Chapter 4 only
  airfield: entry('airfield', airfield),   // Chapter 5 only
}
