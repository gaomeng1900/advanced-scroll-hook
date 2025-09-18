import { useScroll } from '../lib'

function App() {
	const scrollData = useScroll()

	return (
		<div className="min-h-screen flex flex-col">
			<header className="bg-blue-600 text-white p-4">
				<h1 className="text-2xl font-bold">useScroll Demo</h1>
			</header>

			<main className="flex-1 p-8">
				<h2 className="text-xl mb-4">Main Content</h2>
				<p>This is the demo page for the useScroll hook.</p>
				<p>Scroll data: {JSON.stringify(scrollData)}</p>

				{/* Add some content to make scrolling possible */}
				<div className="mt-8 space-y-4">
					{Array.from({ length: 50 }, (_, i) => (
						<div key={i} className="p-4 bg-gray-100 rounded">
							Content block {i + 1}
						</div>
					))}
				</div>
			</main>

			<footer className="bg-gray-800 text-white p-4">
				<p>&copy; 2025 useScroll Hook Demo</p>
			</footer>
		</div>
	)
}

export default App
