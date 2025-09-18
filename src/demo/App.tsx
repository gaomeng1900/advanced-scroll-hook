import { useCallback, useEffect, useRef, useState } from 'react'

import { useScroll } from '../lib'

type DemoType = 'basic' | 'keyDiv'

// 基础 Demo 组件
function BasicDemo() {
	const containerRef = useRef<HTMLDivElement>(null)

	// 基础滚动监听
	const { scrollData, percentToScrollHeight, setScroll } = useScroll()

	// 自定义容器滚动监听
	const containerScroll = useScroll({
		container: containerRef.current || undefined,
		startHeight: 0,
		endHeight: 1000,
	})

	// 演示智能吸附功能
	useEffect(() => {
		if (!scrollData.isScrolling && scrollData.percent > 0) {
			// 吸附到最近的 25% 位置
			const snapPoints = [0, 0.25, 0.5, 0.75, 1]
			const currentPercent = scrollData.percent

			// 找到最近的吸附点
			const nearest = snapPoints.reduce((prev, curr) =>
				Math.abs(curr - currentPercent) < Math.abs(prev - currentPercent) ? curr : prev
			)

			// 如果距离吸附点足够近，则吸附
			if (Math.abs(nearest - currentPercent) < 0.05) {
				const targetHeight = percentToScrollHeight(nearest)
				setScroll(targetHeight, true)
			}
		}
	}, [scrollData.isScrolling, scrollData.percent, percentToScrollHeight, setScroll])

	return (
		<div className="min-h-screen">
			{/* 固定的状态显示面板 */}
			<div className="fixed top-20 right-4 bg-white shadow-lg rounded-lg p-4 z-10 max-w-sm">
				<h3 className="font-bold mb-2">Scroll Status</h3>
				<div className="text-sm space-y-1">
					<div>Position: {Math.round(scrollData.scrollY)}px</div>
					<div>Percent: {(scrollData.percent * 100).toFixed(1)}%</div>
					<div>Direction: {scrollData.direction}</div>
					<div>Scrolling: {scrollData.isScrolling ? 'Yes' : 'No'}</div>
				</div>

				<div className="mt-4 space-y-2">
					<button
						onClick={() => setScroll(0, true)}
						className="w-full px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
					>
						Go to Top
					</button>
					<button
						onClick={() => setScroll(percentToScrollHeight(0.5), true)}
						className="w-full px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
					>
						Go to 50%
					</button>
					<button
						onClick={() => setScroll(percentToScrollHeight(1), true)}
						className="w-full px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
					>
						Go to Bottom
					</button>
				</div>
			</div>

			{/* 进度条 */}
			<div className="fixed top-16 left-0 w-full h-1 bg-gray-200 z-20">
				<div
					className="h-full bg-blue-500 transition-all duration-100"
					style={{ width: `${scrollData.percent * 100}%` }}
				/>
			</div>

			<header className="bg-blue-600 text-white p-8">
				<h1 className="text-4xl font-bold">Basic Demo</h1>
				<p className="mt-2 text-blue-100">Basic scroll tracking and control functionality</p>
			</header>

			{/* 主要内容区域 */}
			<main className="p-8">
				<section className="mb-16">
					<h2 className="text-2xl font-bold mb-4">Basic Scroll Tracking</h2>
					<p className="text-gray-600 mb-4">
						This demo shows the basic functionality of the useScroll hook. The hook tracks scroll
						position, calculates percentage, detects direction, and provides smooth scrolling
						controls.
					</p>

					{/* 动画元素 - 根据滚动位置变化 */}
					<div
						className="w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg transition-all duration-300"
						style={{
							transform: `rotate(${scrollData.percent * 360}deg) scale(${0.5 + scrollData.percent * 0.5})`,
							opacity: 0.3 + scrollData.percent * 0.7,
						}}
					/>
				</section>

				{/* 大量内容用于滚动 */}
				<section className="space-y-8">
					{Array.from({ length: 20 }, (_, i) => (
						<div key={i} className="p-6 bg-gray-50 rounded-lg">
							<h3 className="text-xl font-semibold mb-2">Section {i + 1}</h3>
							<p className="text-gray-600 leading-relaxed">
								This is section {i + 1}. The useScroll hook is tracking your scroll position and
								updating the progress bar at the top. Notice how the animated element rotates and
								scales based on your scroll percentage. You can also use the buttons in the control
								panel to jump to specific positions.
							</p>

							{/* 每个 section 显示当前滚动状态 */}
							<div className="mt-4 p-3 bg-white rounded border text-sm">
								<div>Current scroll: {Math.round(scrollData.scrollY)}px</div>
								<div>Progress: {(scrollData.percent * 100).toFixed(1)}%</div>
							</div>
						</div>
					))}
				</section>

				{/* 自定义容器滚动演示 */}
				<section className="mt-16">
					<h2 className="text-2xl font-bold mb-4">Custom Container Scroll</h2>
					<p className="text-gray-600 mb-4">
						This demonstrates scrolling within a custom container element:
					</p>

					<div
						ref={containerRef}
						className="h-64 overflow-y-auto border-2 border-gray-300 rounded-lg p-4 bg-gray-50"
					>
						<div className="space-y-4">
							{Array.from({ length: 30 }, (_, i) => (
								<div key={i} className="p-3 bg-white rounded shadow-sm">
									Container item {i + 1}
									{containerRef.current && (
										<div className="text-xs text-gray-500 mt-1">
											Container scroll: {Math.round(containerScroll.scrollData.scrollY)}px (
											{(containerScroll.scrollData.percent * 100).toFixed(1)}%)
										</div>
									)}
								</div>
							))}
						</div>
					</div>
				</section>

				{/* 使用场景说明 */}
				<section className="mt-16 mb-16">
					<h2 className="text-2xl font-bold mb-4">Use Cases</h2>
					<div className="grid md:grid-cols-3 gap-6">
						<div className="p-6 bg-blue-50 rounded-lg">
							<h3 className="font-semibold text-blue-800 mb-2">Progress Indicators</h3>
							<p className="text-blue-600 text-sm">
								Create reading progress bars, scroll-based animations, and visual feedback for long
								content.
							</p>
						</div>
						<div className="p-6 bg-green-50 rounded-lg">
							<h3 className="font-semibold text-green-800 mb-2">Scroll Snapping</h3>
							<p className="text-green-600 text-sm">
								Implement intelligent scroll snapping to specific sections or positions based on
								user behavior.
							</p>
						</div>
						<div className="p-6 bg-purple-50 rounded-lg">
							<h3 className="font-semibold text-purple-800 mb-2">Parallax Effects</h3>
							<p className="text-purple-600 text-sm">
								Create smooth parallax scrolling effects and scroll-triggered animations with
								precise control.
							</p>
						</div>
					</div>
				</section>
			</main>

			<footer className="bg-gray-800 text-white p-8">
				<div className="text-center">
					<p>&copy; 2025 useScroll Hook Demo</p>
					<p className="text-gray-400 text-sm mt-2">
						Scroll to {(scrollData.percent * 100).toFixed(1)}% complete
					</p>
				</div>
			</footer>
		</div>
	)
}

// 关键 Div Demo 组件
function KeyDivDemo() {
	const keyDivRef = useRef<HTMLDivElement>(null)

	// 使用 getBoundingClientRect 直接获取关键 div 的位置
	const calculateScrollRange = useCallback(() => {
		if (!keyDivRef.current) return { startHeight: 0, endHeight: 1000 }

		const rect = keyDivRef.current.getBoundingClientRect()
		const currentScrollY = window.scrollY

		// 关键 div 上边缘在文档中的绝对位置
		const keyDivTop = rect.top + currentScrollY

		// startHeight: 关键 div 上边缘贴住屏幕上边缘时的滚动位置
		const startHeight = keyDivTop

		// endHeight: 关键 div 下边缘贴住屏幕下边缘时的滚动位置
		const endHeight = keyDivTop + rect.height - window.innerHeight

		return {
			startHeight,
			endHeight,
			keyDivTop,
			keyDivHeight: rect.height,
			currentScrollY,
		}
	}, [])

	const [scrollRange, setScrollRange] = useState(() => calculateScrollRange())

	const { scrollData } = useScroll({
		startHeight: scrollRange.startHeight,
		endHeight: scrollRange.endHeight,
	})

	// 在组件挂载后和窗口变化时重新计算范围
	useEffect(() => {
		const updateRange = () => setScrollRange(calculateScrollRange())

		const timer = setTimeout(updateRange, 100) // 等待DOM渲染完成
		window.addEventListener('resize', updateRange)

		return () => {
			clearTimeout(timer)
			window.removeEventListener('resize', updateRange)
		}
	}, [calculateScrollRange])

	// 调试信息
	console.log('KeyDivDemo Debug (getBoundingClientRect):', {
		windowHeight: window.innerHeight,
		...scrollRange,
		currentScrollY: scrollData.scrollY,
		percent: scrollData.percent,
		range: scrollRange.endHeight - scrollRange.startHeight,
		progress: scrollData.scrollY - scrollRange.startHeight,
	})

	return (
		<div className="min-h-screen">
			{/* 固定的状态显示面板 */}
			<div className="fixed top-20 right-4 bg-white shadow-lg rounded-lg p-4 z-10 max-w-sm">
				<h3 className="font-bold mb-2">Key Div Scroll Status</h3>
				<div className="text-sm space-y-1">
					<div>Position: {Math.round(scrollData.scrollY)}px</div>
					<div>Percent: {(scrollData.percent * 100).toFixed(1)}%</div>
					<div>Direction: {scrollData.direction}</div>
					<div>Scrolling: {scrollData.isScrolling ? 'Yes' : 'No'}</div>
				</div>
				<div className="mt-2 text-xs text-gray-500">
					<div>Start: {Math.round(scrollRange.startHeight)}px</div>
					<div>End: {Math.round(scrollRange.endHeight)}px</div>
				</div>
			</div>

			{/* 进度条 */}
			<div className="fixed top-16 left-0 w-full h-1 bg-gray-200 z-20">
				<div
					className="h-full bg-green-500 transition-all duration-100"
					style={{ width: `${scrollData.percent * 100}%` }}
				/>
			</div>

			<header className="bg-green-600 text-white p-8">
				<h1 className="text-4xl font-bold">Key Div Demo</h1>
				<p className="mt-2 text-green-100">
					Testing scroll tracking for a specific div with custom range
				</p>
			</header>

			{/* 前置占位 div - 110vh */}
			<div className="bg-gray-100 flex items-center justify-center" style={{ height: '110vh' }}>
				<div className="text-center">
					<h2 className="text-2xl font-bold text-gray-700">前置占位区域</h2>
					<p className="text-gray-600 mt-2">110vh 高度</p>
					<p className="text-sm text-gray-500 mt-4">
						当关键 div 的上边缘刚好贴住屏幕上边缘时，percent = 0
					</p>
				</div>
			</div>

			{/* 关键 div - 300vh */}
			<div
				ref={keyDivRef}
				className="bg-gradient-to-b from-blue-50 to-purple-50 relative"
				style={{ height: '300vh' }}
			>
				{/* 关键 div 内的内容 */}
				<div className="sticky top-0 h-screen flex items-center justify-center">
					<div
						className="text-center bg-white/90 backdrop-blur-sm rounded-lg p-8 shadow-lg transition-all duration-75"
						style={{
							// 进入和离开动画效果
							transform: `scale(${Math.max(0.5, Math.min(1.2, 0.8 + scrollData.percent * 0.4))})`,
							opacity: scrollData.percent < -0.3 || scrollData.percent > 1.3 ? 0.3 : 1,
						}}
					>
						<h2 className="text-3xl font-bold text-gray-800 mb-4">关键 Div</h2>
						<div
							className="text-6xl font-bold mb-4 transition-colors duration-100"
							style={{
								color:
									scrollData.percent < 0
										? '#ef4444'
										: scrollData.percent > 1
											? '#f59e0b'
											: '#2563eb',
							}}
						>
							{(scrollData.percent * 100).toFixed(1)}%
						</div>
						<p className="text-gray-600 mb-4">
							当前滚动百分比
							{scrollData.percent < 0 && ' (进入前)'}
							{scrollData.percent >= 0 && scrollData.percent <= 1 && ' (视野内)'}
							{scrollData.percent > 1 && ' (离开后)'}
						</p>

						{/* 扩展范围的可视化进度条 */}
						<div className="w-64 h-4 bg-gray-200 rounded-full overflow-hidden relative">
							{/* 负值区域 */}
							{scrollData.percent < 0 && (
								<div
									className="absolute right-full top-0 h-full bg-red-400 transition-all duration-75"
									style={{ width: `${Math.abs(scrollData.percent) * 100}px` }}
								/>
							)}
							{/* 0-1 区域 */}
							<div
								className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-75"
								style={{ width: `${Math.max(0, Math.min(100, scrollData.percent * 100))}%` }}
							/>
							{/* 大于1区域 */}
							{scrollData.percent > 1 && (
								<div
									className="absolute left-full top-0 h-full bg-orange-400 transition-all duration-75"
									style={{ width: `${(scrollData.percent - 1) * 100}px` }}
								/>
							)}
						</div>

						<div className="mt-4 text-sm text-gray-500 space-y-1">
							<div>高度: 300vh</div>
							<div>滚动方向: {scrollData.direction}</div>
							<div>正在滚动: {scrollData.isScrolling ? '是' : '否'}</div>
							<div className="font-mono">
								范围:{' '}
								{scrollData.percent < -0.5
									? '远离前'
									: scrollData.percent < 0
										? '接近中'
										: scrollData.percent <= 1
											? '视野内'
											: scrollData.percent < 1.5
												? '离开中'
												: '远离后'}
							</div>
						</div>

						{/* 扩展的滚动状态指示器 */}
						<div className="mt-6 flex justify-center space-x-2">
							<div
								className={`w-3 h-3 rounded-full transition-colors ${
									scrollData.percent < -0.2 ? 'bg-red-500' : 'bg-gray-300'
								}`}
								title="远离前 (< -0.2)"
							/>
							<div
								className={`w-3 h-3 rounded-full transition-colors ${
									scrollData.percent >= -0.2 && scrollData.percent < 0
										? 'bg-orange-500'
										: 'bg-gray-300'
								}`}
								title="接近中 (-0.2 ~ 0)"
							/>
							<div
								className={`w-3 h-3 rounded-full transition-colors ${
									scrollData.percent === 0 ? 'bg-green-500' : 'bg-gray-300'
								}`}
								title="上边缘贴住屏幕上边缘 (0)"
							/>
							<div
								className={`w-3 h-3 rounded-full transition-colors ${
									scrollData.percent > 0 && scrollData.percent < 1 ? 'bg-blue-500' : 'bg-gray-300'
								}`}
								title="视野内 (0 ~ 1)"
							/>
							<div
								className={`w-3 h-3 rounded-full transition-colors ${
									scrollData.percent === 1 ? 'bg-purple-500' : 'bg-gray-300'
								}`}
								title="下边缘贴住屏幕下边缘 (1)"
							/>
							<div
								className={`w-3 h-3 rounded-full transition-colors ${
									scrollData.percent > 1 && scrollData.percent <= 1.2
										? 'bg-yellow-500'
										: 'bg-gray-300'
								}`}
								title="离开中 (1 ~ 1.2)"
							/>
							<div
								className={`w-3 h-3 rounded-full transition-colors ${
									scrollData.percent > 1.2 ? 'bg-gray-500' : 'bg-gray-300'
								}`}
								title="远离后 (> 1.2)"
							/>
						</div>
					</div>
				</div>

				{/* 背景装饰 */}
				<div className="absolute inset-0 pointer-events-none">
					{Array.from({ length: 20 }, (_, i) => (
						<div
							key={i}
							className="absolute w-2 h-2 bg-blue-300/30 rounded-full"
							style={{
								left: `${Math.random() * 100}%`,
								top: `${(i / 20) * 100}%`,
								transform: `translateY(${scrollData.percent * 100}px)`,
							}}
						/>
					))}
				</div>
			</div>

			{/* 后置占位 div - 110vh */}
			<div className="bg-gray-200 flex items-center justify-center" style={{ height: '110vh' }}>
				<div className="text-center">
					<h2 className="text-2xl font-bold text-gray-700">后置占位区域</h2>
					<p className="text-gray-600 mt-2">110vh 高度</p>
					<p className="text-sm text-gray-500 mt-4">
						当关键 div 的下边缘刚好贴住屏幕下边缘时，percent = 1
					</p>
				</div>
			</div>
		</div>
	)
}

function App() {
	const [currentDemo, setCurrentDemo] = useState<DemoType>('basic')

	const demos = [
		{ id: 'basic' as const, title: 'Basic Demo', description: '基础滚动监听和控制功能' },
		{ id: 'keyDiv' as const, title: 'Key Div Demo', description: '关键 div 的自定义范围滚动监听' },
	]

	return (
		<div className="min-h-screen">
			{/* 导航栏 */}
			<nav className="fixed top-0 left-0 w-full bg-white shadow-md z-30">
				<div className="max-w-6xl mx-auto px-4">
					<div className="flex items-center justify-between h-16">
						<div className="flex items-center space-x-4">
							<h1 className="text-xl font-bold text-gray-800">useScroll Demo</h1>
						</div>
						<div className="flex space-x-1">
							{demos.map((demo) => (
								<button
									key={demo.id}
									onClick={() => setCurrentDemo(demo.id)}
									className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
										currentDemo === demo.id
											? 'bg-blue-100 text-blue-700'
											: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
									}`}
									title={demo.description}
								>
									{demo.title}
								</button>
							))}
						</div>
					</div>
				</div>
			</nav>

			{/* Demo 内容 */}
			<div className="pt-16">
				{currentDemo === 'basic' && <BasicDemo />}
				{currentDemo === 'keyDiv' && <KeyDivDemo />}
			</div>
		</div>
	)
}

export default App
