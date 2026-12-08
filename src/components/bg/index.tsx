import type { BgId } from '../../lib/bg'
import City from './City'
import Contours from './Contours'
import Flow from './Flow'
import Globe from './Globe'
import Glow from './Glow'
import Mountains from './Mountains'

/** Hero background. `far` sits behind the name; `near` (mountains only) climbs in front of it. */
export default function Background({ id, part }: { id: BgId; part: 'far' | 'near' }) {
  if (id === 'mountains') return <Mountains part={part} />
  if (part === 'near') return null
  switch (id) {
    case 'contours':
      return <Contours />
    case 'globe':
      return <Globe />
    case 'city':
      return <City />
    case 'flow':
      return <Flow />
    case 'glow':
      return <Glow />
  }
}
