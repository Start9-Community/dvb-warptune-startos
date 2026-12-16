import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_1_56_0_0 } from './v1.56.0_0'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_1_56_0_0],
})
