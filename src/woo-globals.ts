import { camelCaseDash } from './utils.js'

export const wooPackages = [
  // wc-admin packages
  '@woocommerce/admin-layout',
  '@woocommerce/block-templates',
  '@woocommerce/components',
  '@woocommerce/csv-export',
  '@woocommerce/currency',
  '@woocommerce/customer-effort-score',
  '@woocommerce/data',
  '@woocommerce/date',
  '@woocommerce/dependency-extraction-webpack-plugin',
  '@woocommerce/eslint-plugin',
  '@woocommerce/experimental',
  '@woocommerce/explat',
  '@woocommerce/extend-cart-checkout-block',
  '@woocommerce/navigation',
  '@woocommerce/notices',
  '@woocommerce/number',
  '@woocommerce/product-editor',
  '@woocommerce/settings-editor',
  '@woocommerce/tracks',
  '@woocommerce/remote-logging',
  '@woocommerce/sanitize',
  // wc-blocks packages
  '@woocommerce/blocks-checkout',
  '@woocommerce/blocks-components',
  '@woocommerce/block-data',
  '@woocommerce/blocks-registry',
  '@woocommerce/price-format',
  '@woocommerce/settings',
]

const WOOCOMMERCE_NAMESPACE = '@woocommerce/'

export const wooRequestToExternal = (request: string) => {
  if (wooPackages.includes(request)) {
    const handle = request.substring(WOOCOMMERCE_NAMESPACE.length)
    const irregularExternalMap = {
      'block-data': ['wc', 'wcBlocksData'],
      'blocks-registry': ['wc', 'wcBlocksRegistry'],
      settings: ['wc', 'wcSettings'],
    }

    if (irregularExternalMap[handle]) {
      return irregularExternalMap[handle]
    }

    return ['wc', camelCaseDash(handle)]
  }
}

export const wooRequestToHandle = (request: string) => {
  if (wooPackages.includes(request)) {
    const handle = request.substring(WOOCOMMERCE_NAMESPACE.length)
    const irregularHandleMap = {
      data: 'wc-store-data',
      'block-data': 'wc-blocks-data-store',
      'csv-export': 'wc-csv',
    }

    if (irregularHandleMap[handle]) {
      return irregularHandleMap[handle]
    }

    return 'wc-' + handle
  }
}
