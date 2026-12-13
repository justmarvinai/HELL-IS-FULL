import {defineConfig} from 'vite'

export default defineConfig({
  base:'./',
  appType:'mpa',
  // r169 associates materials with node shaders by constructor name.
  esbuild:{keepNames:true},
  build:{
    target:'es2022',chunkSizeWarningLimit:2100,
    rollupOptions:{output:{manualChunks:{physics:['@dimforge/rapier3d-compat'],graphics:['three/webgpu']}}}
  },
  preview:{headers:{'Cache-Control':'no-cache'}}
})
