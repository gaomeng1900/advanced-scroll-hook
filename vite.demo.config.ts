import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [tailwindcss(), react()],
	root: 'src/demo',
	build: {
		outDir: '../../demo-dist',
		emptyOutDir: true,
	},
	publicDir: '../../public',
	server: {
		port: 5181,
	},
})
