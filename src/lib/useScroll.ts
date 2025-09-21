import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseScrollOptions {
	startHeight?: number // 起点高度，默认 0
	endHeight?: number // 终点高度，默认 document.body.scrollHeight
	container?: HTMLElement // 自定义滚动容器，默认 window
}

export interface ScrollData {
	scrollY: number // 当前滚动位置
	percent: number // 当前百分比 (可以为负值或大于1)
	direction: 'up' | 'down' | 'none' // 滚动方向
	isScrolling: boolean // 是否正在滚动
	event?: Event // 原生滚动事件对象
}

export interface UseScrollReturn {
	scrollData: ScrollData
	percentToScrollHeight: (percent: number) => number
	scrollHeightToPercent: (height: number) => number
	setScroll: (target: number, smooth?: boolean) => void
}

export function useScroll(options: UseScrollOptions = {}): UseScrollReturn {
	const { startHeight = 0, endHeight, container } = options

	// 状态管理
	const [scrollData, setScrollData] = useState<ScrollData>({
		scrollY: 0,
		percent: 0,
		direction: 'none',
		isScrolling: false,
		event: undefined,
	})

	// 引用管理
	const rafId = useRef<number | undefined>(undefined)
	const lastScrollY = useRef<number>(0)
	const scrollTimeout = useRef<NodeJS.Timeout | undefined>(undefined)
	const isSetScrolling = useRef<boolean>(false) // 标记是否为程序触发的滚动

	// 获取滚动容器的相关信息
	const getScrollInfo = useCallback(() => {
		if (container) {
			return {
				scrollY: container.scrollTop,
				scrollHeight: container.scrollHeight,
				clientHeight: container.clientHeight,
			}
		} else {
			return {
				scrollY: window.scrollY,
				scrollHeight: document.body.scrollHeight,
				clientHeight: window.innerHeight,
			}
		}
	}, [container])

	// 计算百分比
	const calculatePercent = useCallback(
		(scrollY: number) => {
			const { scrollHeight, clientHeight } = getScrollInfo()
			const actualEndHeight = endHeight ?? scrollHeight - clientHeight
			const range = actualEndHeight - startHeight

			// 防止除零错误，当范围无效时返回 0
			if (range <= 0) return 0

			const progress = scrollY - startHeight
			return progress / range
		},
		[startHeight, endHeight, getScrollInfo]
	)

	// 百分比转滚动高度
	const percentToScrollHeight = useCallback(
		(percent: number) => {
			const { scrollHeight, clientHeight } = getScrollInfo()
			const actualEndHeight = endHeight ?? scrollHeight - clientHeight
			const range = actualEndHeight - startHeight
			return startHeight + percent * range
		},
		[startHeight, endHeight, getScrollInfo]
	)

	// 滚动高度转百分比
	const scrollHeightToPercent = useCallback(
		(height: number) => {
			return calculatePercent(height)
		},
		[calculatePercent]
	)

	// 设置滚动位置
	const setScroll = useCallback(
		(target: number, smooth: boolean = false) => {
			isSetScrolling.current = true

			const scrollOptions: ScrollToOptions = {
				top: target,
				behavior: smooth ? 'smooth' : 'instant',
			}

			if (container) {
				container.scrollTo(scrollOptions)
			} else {
				window.scrollTo(scrollOptions)
			}

			// 延迟重置标记，确保滚动事件处理完成
			setTimeout(() => {
				isSetScrolling.current = false
			}, 100)
		},
		[container]
	)

	// 处理滚动事件
	const handleScroll = useCallback(
		(event: Event) => {
			// 如果是程序触发的滚动，忽略
			if (isSetScrolling.current) return

			if (rafId.current) {
				cancelAnimationFrame(rafId.current)
			}

			rafId.current = requestAnimationFrame(() => {
				const { scrollY } = getScrollInfo()
				const percent = calculatePercent(scrollY)

				// 计算滚动方向
				let direction: 'up' | 'down' | 'none' = 'none'
				if (scrollY > lastScrollY.current) {
					direction = 'down'
				} else if (scrollY < lastScrollY.current) {
					direction = 'up'
				}

				lastScrollY.current = scrollY

				// 更新滚动状态
				setScrollData((prev) => ({
					...prev,
					scrollY,
					percent,
					direction,
					isScrolling: true,
					event,
				}))

				// 清除之前的定时器
				if (scrollTimeout.current) {
					clearTimeout(scrollTimeout.current)
				}

				// 设置滚动结束检测
				scrollTimeout.current = setTimeout(() => {
					setScrollData((prev) => ({
						...prev,
						isScrolling: false,
						event: undefined, // 滚动结束时清除 event
					}))
				}, 150)
			})
		},
		[getScrollInfo, calculatePercent]
	)

	// 处理窗口大小变化
	const handleResize = useCallback(() => {
		// 重新计算当前百分比，因为滚动高度可能发生变化
		const { scrollY } = getScrollInfo()
		const percent = calculatePercent(scrollY)

		setScrollData((prev) => ({
			...prev,
			scrollY,
			percent,
			event: undefined, // resize 时清除 event
		}))
	}, [getScrollInfo, calculatePercent])

	// 初始化和事件监听
	useEffect(() => {
		const target = container || window

		// 初始化状态
		const { scrollY } = getScrollInfo()
		const percent = calculatePercent(scrollY)
		lastScrollY.current = scrollY

		setScrollData({
			scrollY,
			percent,
			direction: 'none',
			isScrolling: false,
			event: undefined,
		})

		// 添加事件监听
		target.addEventListener('scroll', handleScroll, { passive: true })
		window.addEventListener('resize', handleResize, { passive: true })

		return () => {
			// 清理事件监听
			target.removeEventListener('scroll', handleScroll)
			window.removeEventListener('resize', handleResize)

			// 清理定时器和动画帧
			if (rafId.current) {
				cancelAnimationFrame(rafId.current)
			}
			if (scrollTimeout.current) {
				clearTimeout(scrollTimeout.current)
			}
		}
	}, [container, handleScroll, handleResize, getScrollInfo, calculatePercent])

	return {
		scrollData,
		percentToScrollHeight,
		scrollHeightToPercent,
		setScroll,
	}
}
