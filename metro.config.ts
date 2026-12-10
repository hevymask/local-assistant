import { getDefaultConfig } from 'expo/metro-config'
import { withUniwindConfig } from 'uniwind/metro'

const defaultConfig = getDefaultConfig(import.meta.dirname)

export default withUniwindConfig(defaultConfig, {
  cssEntryFile: './src/index.css',
  dtsFile: './uniwind-types.d.ts'
})
