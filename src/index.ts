import { assetize, requestToExternal, requestToHandle } from './plugin.js'
import { wooPackages } from './woo-globals.js'

export default {
  assetize,
}

export { assetize, requestToExternal, requestToHandle }

export const wpExternals = [
  ...wooPackages,
  '@wordpress/element',
  '@wordpress/core-data',
  '@wordpress/data',
  '@wordpress/components',
  '@wordpress/block-editor',
  'react',
  'react-dom',
  'react/jsx-dev-runtime',
  'react/jsx-runtime',
]
