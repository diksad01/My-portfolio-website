'use client'

import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 })
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    // Only enable custom cursor on fine pointer devices (desktop with mouse)
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    
    function checkDevice() {
      setIsDesktop(mediaQuery.matches && window.innerWidth >= 1024)
    }

    checkDevice()
    mediaQuery.addEventListener('change', checkDevice)
    window.addEventListener('resize', checkDevice)

    return () => {
      mediaQuery.removeEventListener('change', checkDevice)
      window.removeEventListener('resize', checkDevice)
    }
  }, [])

  useEffect(() => {
    if (!isDesktop) return

    document.documentElement.classList.add('custom-cursor-active')

    let animationFrameId: number
    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      setPosition({ x: targetX, y: targetY })
      if (!isVisible) setIsVisible(true)
    }

    const onMouseDown = () => setIsClicked(true)
    const onMouseUp = () => setIsClicked(false)

    const onMouseLeave = () => setIsVisible(false)
    const onMouseEnter = () => setIsVisible(true)

    // Smooth lerp for trailing ring
    const animate = () => {
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18
      setTrailingPos({ x: currentX, y: currentY })
      animationFrameId = requestAnimationFrame(animate)
    }

    animationFrameId = requestAnimationFrame(animate)

    // Detect hover on interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const interactive = target.closest('a, button, input, textarea, summary, [role="button"], .interactive')
      setIsHovered(!!interactive)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
    }
  }, [isDesktop, isVisible])

  if (!isDesktop || !isVisible) return null

  return (
    <>
      {/* Inner precise dot */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-cyan-400 shadow-[0_0_12px_#00f2fe] transition-transform duration-75 ease-out"
        style={{
          width: isHovered ? '8px' : '6px',
          height: isHovered ? '8px' : '6px',
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${
            isClicked ? 0.7 : isHovered ? 1.4 : 1
          })`,
        }}
      />

      {/* Outer ambient trailing ring */}
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border transition-all duration-300 ease-out"
        style={{
          width: isHovered ? '52px' : '32px',
          height: isHovered ? '52px' : '32px',
          borderColor: isHovered ? 'rgba(0, 242, 254, 0.75)' : 'rgba(0, 242, 254, 0.35)',
          backgroundColor: isHovered ? 'rgba(0, 242, 254, 0.08)' : 'transparent',
          boxShadow: isHovered ? '0 0 25px rgba(0, 242, 254, 0.3)' : 'none',
          backdropFilter: isHovered ? 'blur(1px)' : 'none',
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0) translate(-50%, -50%) scale(${
            isClicked ? 0.85 : 1
          })`,
        }}
      />
    </>
  )
}
