import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join,relative,sep } from 'node:path'
import type { Plugin } from 'vite'

function offlineBuild():Plugin {
  return {
    name:'moneywise-offline',
    apply:'build',
    writeBundle({dir}){
      if(!dir)throw Error('Offline build needs an output directory')
      const template=readFileSync('scripts/offline-worker.js','utf8')
      const files=readdirSync(dir,{recursive:true,withFileTypes:true})
        .filter(f=>f.isFile() && f.name!=='sw.js' && !f.name.endsWith('.map'))
        .map(f=>relative(dir,join(f.parentPath,f.name)).split(sep).join('/')).sort()
      const hash=createHash('sha256').update(template)
      for(const file of files)hash.update(file).update(readFileSync(join(dir,file)))
      const worker=template.replace('__VERSION__',hash.digest('hex').slice(0,20))
        .replace('__ASSETS__.map',JSON.stringify(files)+'.map')
      writeFileSync(join(dir,'sw.js'),worker)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), offlineBuild()],
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      include: ['src/{domain,application,storage,store}/**/*.ts'],
      reporter: ['text', 'html', 'json-summary'],
    },
  },
})
