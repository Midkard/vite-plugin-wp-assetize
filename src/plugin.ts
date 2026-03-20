import { walk } from 'estree-walker'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { wooRequestToExternal, wooRequestToHandle } from './woo-globals.js'
import { wpRequestToExternal, wpRequestToHandle } from './wp-globals.js'

const generateFileHash = (code) => createHash('sha1').update(code).digest('hex').slice(0, 20)

function getDependencies(file, bundle) {
  const dependencies = new Set()
  const { imports, modules } = file
  Object.keys(modules).forEach((id) => {
    globalImports[id]?.forEach((val) => dependencies.add(val))
  })
  if (imports.length) {
    imports.forEach((id) => {
      const fileInfo = bundle[id]
      if (!fileInfo) {
        return
      }
      getDependencies(fileInfo, bundle).forEach((val) => dependencies.add(val))
    })
  }
  return dependencies
}

const globalImports = {}

export const assetize = (srcDir: string): Plugin => {
  return {
    name: 'vite-plugin-wp-assetize',

    resolveId(id) {
      this.environment.logger.info(id)
    },

    async transform(code, id) {
      if (id.includes('node_modules')) {
        return
      }
      if (!id.includes(srcDir)) {
        return
      }
      const isJs =
        id.endsWith('js') || id.endsWith('jsx') || id.endsWith('ts') || id.endsWith('tsx')
      if (!isJs) {
        return
      }
      // if (this.environment.mode === 'build') {
      // this.environment.logger.error(Object.keys(this.environment));
      // this.environment.logger.info(id);
      let ast
      try {
        ast = this.parse(code)
      } catch {
        this.environment.logger.error(`Failed to parse code, skip ${id}`)
        return
      }

      globalImports[id] = globalImports[id] || new Set()
      walk(ast, {
        enter(node) {
          if (!/^importdec/i.test(node.type)) {
            return
          }
          //@ts-expect-error source
          const name = requestToExternal(node.source?.value)
          if (name !== undefined) {
            //@ts-expect-error source
            globalImports[id].add(node.source?.value)
          }
        },
      })
      // }
    },

    generateBundle(_options, bundle) {
      Object.entries(bundle).forEach(([_fileName, fileInfo]) => {
        if ('isEntry' in fileInfo && fileInfo.isEntry) {
          const dependencies = [...getDependencies(fileInfo, bundle).values()].map(
            (val) => requestToHandle(val) || val,
          )
          const hash = generateFileHash(fileInfo.code)
          const facadeModuleId = fileInfo.facadeModuleId || ''
          if (facadeModuleId.includes('src/blocks/')) {
            const blockName = facadeModuleId.split('src/blocks/')[1]?.split('/')[0] || 'block'
            this.emitFile({
              type: 'asset',
              fileName: `blocks/${blockName}/asset.php`,
              source: `<?php return ["dependencies" => ${JSON.stringify(Array.from(dependencies))}, "version" => "${hash}"];`,
            })
            this.emitFile({
              type: 'asset',
              fileName: `blocks/${blockName}/block.json`,
              source: readFileSync(path.dirname(facadeModuleId) + '/block.json'),
            })
            this.emitFile({
              type: 'asset',
              fileName: `blocks/${blockName}/render.php`,
              source: readFileSync(path.dirname(facadeModuleId) + '/render.php'),
            })
            return
          }

          this.emitFile({
            type: 'asset',
            fileName: fileInfo.name + '.asset.php',
            source: `<?php return ["dependencies" => ${JSON.stringify(Array.from(dependencies))}, "version" => "${hash}"];`,
          })
          this.emitFile({
            type: 'asset',
            fileName: fileInfo.name + '.dependencies.json',
            source: JSON.stringify(Array.from(dependencies)),
          })
        }
      })
    },
  }
}

export const requestToExternal = (request: string) => {
  return wpRequestToExternal(request) || wooRequestToExternal(request)
}

export const requestToHandle = (request) => {
  return wpRequestToHandle(request) || wooRequestToHandle(request)
}
