import React, { useRef, useState } from 'react'
import Button from './Button'
import { TiLocationArrow } from 'react-icons/ti'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)

// ✅ Import videos from assets
import hero1 from '../assets/videos/hero-1.mp4'
import hero2 from '../assets/videos/hero-2.mp4'
import hero3 from '../assets/videos/hero-3.mp4'
import hero4 from '../assets/videos/hero-4.mp4'

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1)
  const [hasClicked, setHasClicked] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const totalVideos = 4
  const nextVideoRef = useRef(null)

  const upcomingVideoIndex = currentIndex === totalVideos ? 1 : currentIndex + 1

  const handleMainVideoLoad = () => {
    setIsLoading(false)
  }

  const handleMiniVdClick = () => {
    setHasClicked(true)
    setCurrentIndex((prevIndex) => (prevIndex >= totalVideos ? 1 : prevIndex + 1))
  }

  useGSAP(() => {
    if (hasClicked) {
      gsap.to('#next-video', {
        visibility: 'visible',
        opacity: 0,
        backgroundColor: 'black',
      })

      gsap.to('#next-video', {
        opacity: 1,
        transformOrigin: 'center center',
        scale: 1,
        width: '100%',
        height: '100%',
        duration: 1,
        ease: 'power1.inOut',
        onStart: () => {
          const video = nextVideoRef.current
          if (video) {
            video.currentTime = 0
            video.play().catch(() => {})
          }
        },
      })

      gsap.from('#current-video', {
        transformOrigin: 'center center',
        opacity: 0,
        duration: 1,
        ease: 'power1.inOut',
      })
    }
  }, { dependencies: [currentIndex], revertOnUpdate: true })

  useGSAP(() => {
    gsap.set('#video-frame', {
      clipPath: 'polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)',
      borderRadius: '0 0 40% 10%',
    })

    gsap.from('#video-frame', {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      borderRadius: '0 0 0 0',
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '#video-frame',
        start: 'center center',
        end: 'bottom center',
        scrub: true,
      },
    })
  })

  const getVideoSrc = (index) => {
    switch (index) {
      case 1:
        return hero1
      case 2:
        return hero2
      case 3:
        return hero3
      case 4:
        return hero4
      default:
        return hero1
    }
  }

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {isLoading && (
        <div className="flex-center absolute z-100 h-dvh w-screen bg-black/80">
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div>
          {/* Small clickable video preview */}
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <div
              onClick={handleMiniVdClick}
              className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in-out hover:scale-100 hover:opacity-100"
            >
              <video
                src={getVideoSrc(upcomingVideoIndex)}
                loop
                muted
                id="current-video"
                className="size-64 origin-center scale-150 object-cover object-center"
              />
            </div>
          </div>

          {/* Next video (for GSAP transition) */}
          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
          />

          {/* Main background video */}
          <video
            src={getVideoSrc(currentIndex)}
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleMainVideoLoad}
          />
        </div>

        {/* Text + Button content */}
        <h1 className="special-font hero-heading absolute bottom-5 z-40 font-bold text-white">
          G<b>a</b>ming
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">
              redefi<b>n</b>e
            </h1>

            <p className="mb-5 max-w-64 font-robert-medium text-blue-100">
              Enter the metaverse of the future
              <br /> Unleash your creativity
            </p>

            <Button
              id="watch-trailer"
              title="Watch Trailer"
              leftIcon={<TiLocationArrow />}
              containerClass="!bg-yellow-300 flex-center text-black hover:bg-yellow-400 gap-1"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
