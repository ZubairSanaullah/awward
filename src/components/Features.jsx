import { useRef, useState } from 'react'
import { TiLocationArrow } from 'react-icons/ti'

/* ======= BentoTilt (Smooth Tilt Effect) ======= */
const BentoTilt = ({ children, className = '' }) => {
  const [transformStyle, setTransformStyle] = useState('');
  const itemRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!itemRef.current) return;

    const { left, top, width, height } = itemRef.current.getBoundingClientRect();

    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;

    // smoother tilt range (adjusted)
    const tiltX = (relativeX - 0.5) * 10;
    const tiltY = (relativeY - 0.5) * -10;

    const newTransform = `perspective(800px) rotateX(${tiltY}deg) rotateY(${tiltX}deg) scale3d(0.98, 0.98, 0.98)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    // smoothly reset tilt
    setTransformStyle('perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      ref={itemRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${className} transition-transform duration-300 ease-out will-change-transform`}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

/* ======= BentoCard ======= */
const BentoCard = ({ src, title, desc }) => {
  return (
    <div className='relative size-full overflow-hidden rounded-md'>
      <video 
        src={src}
        loop
        muted
        autoPlay
        playsInline
        className='absolute left-0 top-0 size-full object-cover object-center'
      />
      <div className='relative z-10 flex size-full flex-col justify-between p-5 text-blue-50'>
        <div>
          <h1 className='bento-title special-font'>{title}</h1>
          {desc && (
            <p className='mt-3 max-w-64 text-xs md:text-base'>{desc}</p>
          )}
        </div>
      </div>
    </div>
  );
};

/* ======= Features Section ======= */
const Features = () => {
  return (
    <section className='bg-black pb-52'>
      <div className='container mx-auto px-3 md:px-10'>
        
        {/* Header text */}
        <div className='px-5 py-32'>
          <p className='font-circular-web text-lg text-blue-50'>
            Into the metaverse of the future
          </p>
          <p className='max-w-md font-circular-web text-lg text-blue-50 opacity-50'>
            Unleash your creativity in the metaverse of the future and discover endless possibilities. 
            Join us today and embark on a journey of limitless possibilities.
          </p>
        </div>

        {/* Top Large Card */}
        <BentoTilt className='border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]'>
          <BentoCard 
            src='videos/feature-1.mp4'
            title={<>radi<b>a</b>ly</>}
            desc='A cross-platform metaverse for the future of creativity. Turn your activity into a unique digital work of art.'
          />
        </BentoTilt>

        {/* 3-Card Grid (Genuine / Novelent / Azulo) */}
        <div className='grid grid-cols-1 gap-7 md:grid-cols-3 md:h-[70vh]'>
          <BentoTilt>
            <BentoCard
              src='videos/feature-2.mp4'
              title={<><b>g</b>en<b>u</b>ine</>}
              desc="An anime and gaming-inspired NFT collection - IP owned by you."
            />
          </BentoTilt>

          <BentoTilt>
            <BentoCard
              src='videos/feature-3.mp4'
              title={<>n<b>o</b>ve<b>l</b>ent</>}
              desc="A gamified social hub, where you can socialize, play games, and collect NFTs."
            />
          </BentoTilt>

          <BentoTilt>
            <BentoCard
              src='videos/feature-4.mp4'
              title={<>az<b>u</b>l<b>o</b></>}
              desc="A cross-world AI agent that can help you navigate the metaverse and elevate your experience."
            />
          </BentoTilt>
        </div>

        {/* Bottom Section */}
        <div className='mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 md:h-[65vh]'>
          <BentoTilt>
            <div className='flex size-full flex-col justify-between bg-violet-600 p-5 rounded-md'>
              <h1 className='bento-title special-font max-w-64 text-black'>
                M<b>o</b>re to <b>o</b>ut!
              </h1>
              <TiLocationArrow className='m-5 scale-[5] self-end text-black' />
            </div>
          </BentoTilt>

          <BentoTilt>
            <video 
              src='videos/feature-5.mp4'
              loop
              muted
              autoPlay
              playsInline
              className='size-full object-cover object-center rounded-md'
            />
          </BentoTilt>
        </div>

      </div>
    </section>
  );
};

export default Features;
