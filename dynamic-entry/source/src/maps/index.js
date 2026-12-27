// The callouts, in the order they are played. Only the bank is built so far.
import * as bank from './bank.js'
const thumbs = import.meta.glob('../../thumbs/*.jpg', { query: '?url', import: 'default', eager: true })
const entry = (k, mod) => ({ ...mod.meta, build: mod.build, thumb: thumbs['../../thumbs/' + k + '.jpg'] })
export const MAPS = {
  bank: entry('bank', bank),
}
