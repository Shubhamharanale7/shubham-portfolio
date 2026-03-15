'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (cursorRef.current) {
        cursorRef.current.style.left = mouseX + 'px'
        cursorRef.current.style.top = mouseY + 'px'
      }
    }

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12
      followerY += (mouseY - followerY) * 0.12
      if (followerRef.current) {
        followerRef.current.style.left = followerX + 'px'
        followerRef.current.style.top = followerY + 'px'
      }
      requestAnimationFrame(animate)
    }

    const onEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '20px'
        cursorRef.current.style.height = '20px'
        cursorRef.current.style.background = 'rgba(47,107,255,0.3)'
      }
    }

    const onLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '12px'
        cursorRef.current.style.height = '12px'
        cursorRef.current.style.background = '#2F6BFF'
      }
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor hidden md:block" />
      <div ref={followerRef} className="cursor-follower hidden md:block" />
    </>
  )
}
