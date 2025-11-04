import React, { useRef } from 'react'
import gsap from 'gsap'
import AnimatedTitle from './AnimatedTitle'
import RoundedCorners from './RoundedCorner'
import Button from './Button'

// ✅ Import the entrance image
import entranceImg from '../assets/img/entrance.webp'

const Story = () => {
  const frameRef = useRef(null)
  const lightRef = useRef(null)
  const touchData = useRef({ startX: 0, startY: 0, isDragging: false })

  const resetTilt = () => {
    const element = frameRef.current
    const light = lightRef.current
    if (!element) return

    gsap.to(element, {
      duration: 0.8,
      rotateX: 0,
      rotateY: 0,
      x: 0,
      y: 0,
      transformPerspective: 1000,
      ease: 'power3.out',
    })

    if (light) {
      gsap.to(light, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      })
    }
  }

  const handleMove = (clientX, clientY) => {
    const element = frameRef.current
    const light = lightRef.current
    if (!element) return

    const rect = element.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const percentX = (x - centerX) / centerX
    const percentY = (y - centerY) / centerY

    const maxTilt = 8
    const maxShift = 20

    const rotateY = gsap.utils.clamp(-maxTilt, maxTilt, percentX * maxTilt)
    const rotateX = gsap.utils.clamp(-maxTilt, maxTilt, -percentY * maxTilt)
    const translateX = gsap.utils.clamp(-maxShift, maxShift, percentX * maxShift)
    const translateY = gsap.utils.clamp(-maxShift, maxShift, percentY * maxShift)

    gsap.to(element, {
      duration: 0.4,
      rotateX,
      rotateY,
      x: translateX,
      y: translateY,
      transformPerspective: 1000,
      ease: 'power3.out',
    })

    // 💡 Dynamic light follows the cursor/touch
    if (light) {
      const lightX = gsap.utils.clamp(0, rect.width, x)
      const lightY = gsap.utils.clamp(0, rect.height, y)

      gsap.to(light, {
        x: lightX - rect.width / 2,
        y: lightY - rect.height / 2,
        opacity: 0.35,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }

  // 🖱️ Mouse events
  const handleMouseMove = (e) => handleMove(e.clientX, e.clientY)
  const handleMouseLeave = resetTilt

  // 📱 Touch events
  const handleTouchStart = (e) => {
    const touch = e.touches[0]
    if (!touch) return
    touchData.current = { startX: touch.clientX, startY: touch.clientY, isDragging: true }
  }

  const handleTouchMove = (e) => {
    if (!touchData.current.isDragging) return
    const touch = e.touches[0]
    if (!touch) return
    handleMove(touch.clientX, touch.clientY)
  }

  const handleTouchEnd = () => {
    touchData.current.isDragging = false
    resetTilt()
  }

  return (
    <section id="story" className="min-h-dvh w-screen bg-black text-blue-50 overflow-hidden">
      <div className="flex size-full flex-col items-center py-10 pb-24">
        <p className="font-general text-sm uppercase md:text-[10px]">
          The Multiversal Story
        </p>

        <div className="relative size-full">
          <AnimatedTitle
            title='The St<b>o</b>ry of<br /> Futu<b>re</b> of the Metaverse'
            sectionId="#story"
            containerClass="mt-5 pointer-events-none mix-blend-difference relative z-10 text-center"
          />

          <div className="story-img-container relative">
            <div className="story-img-mask">
              <div className="story-img-content perspective-1000 relative">
                {/* 🌌 Image */}
                <img
                  ref={frameRef}               // ✅ ref stays here
                  src={entranceImg}            // ✅ imported image
                  alt="entrance"
                  className="object-contain will-change-transform touch-none select-none transition-transform duration-300"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                />

                {/* 💡 Dynamic Light Overlay */}
                <div
                  ref={lightRef}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[300%] w-[300%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
                  style={{
                    background:
                      'radial-gradient(circle at center, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.0) 60%)',
                    mixBlendMode: 'soft-light',
                  }}
                ></div>
              </div>
            </div>

            <RoundedCorners />
          </div>
        </div>

        <div className="-mt-80 flex w-full justify-center md:-mt-64 md:me-44 md:justify-end">
          <div className="flex h-full w-fit flex-col items-center md:items-start">
            <p className="mt-3 max-w-sm text-center font-circular-web text-violet-50 md:text-start">
              Where realms converge, lies Nexus and the boundary pillars.
              Discover its secrets and shape your fate amidst infinite
              possibilities.
            </p>

            <Button id="realm-button" title="Enter Nexus" containerClass="mt-5" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Story
