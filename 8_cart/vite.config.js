import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  //caso queira publicar em um arquivo que não seja o principal do site(ex: subdominio) utiliza-se o "base"
  //depois precisa rodar denovo (npm run build)
  base:"/todolist/",
  plugins: [react()],
})
