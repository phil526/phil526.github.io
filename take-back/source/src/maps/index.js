// The four slices, in the order they are played.
import * as checkpoint from './checkpoint.js'
import * as block from './block.js'
import * as wards from './wards.js'
import * as hospital from './hospital.js'
import * as house from './house.js'
const thumbs = import.meta.glob('../../thumbs/*.jpg', { query: '?url', import: 'default', eager: true })
const entry = (k, mod) => ({ ...mod.meta, build: mod.build, thumb: thumbs['../../thumbs/' + k + '.jpg'] })
export const MAPS = {
  checkpoint: entry('checkpoint', checkpoint),
  block: entry('block', block),
  wards: entry('wards', wards),
  hospital: entry('hospital', hospital),
  house: entry('house', house),   // Chapter 1 only (hidden from the map cards)
}
