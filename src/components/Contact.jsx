import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

gsap.registerPlugin(ScrollTrigger);

// ✅ Import images from assets
import contact1 from "../assets/img/contact-1.webp";
import contact2 from "../assets/img/contact-2.webp";
import swordmanPartial from "../assets/img/swordman-partial.webp";
import swordmanFull from "../assets/img/swordman.webp";

const ImageClipBox = ({ src, clipClass, alt }) => (
  <div className={clipClass}>
    <img src={src} alt={alt} className="w-full h-auto object-contain" />
  </div>
);

const Contact = () => {
  const sectionRef = useRef(null);
  const leftImagesRef = useRef(null);
  const rightImageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left images parallax
      gsap.fromTo(
        leftImagesRef.current,
        { y: 0 },
        {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );

      // Swordman parallax
      gsap.fromTo(
        rightImageRef.current,
        { y: 0 },
        {
          y: 120,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative my-20 w-screen min-h-[80vh] px-5 sm:px-10 overflow-hidden"
    >
      <div className="relative flex flex-col items-center justify-center rounded-3xl bg-black py-24 text-blue-50 sm:overflow-hidden">
        {/* --- Left Background Images --- */}
        <div
          ref={leftImagesRef}
          className="absolute inset-y-0 -left-24 hidden sm:block lg:left-20"
        >
          <div className="relative h-full w-72 lg:w-96">
            <ImageClipBox
              src={contact1}
              clipClass="contact-clip-path-1 absolute top-0 left-0"
              alt="contact background 1"
            />
            <ImageClipBox
              src={contact2}
              clipClass="contact-clip-path-2 absolute bottom-0 left-0 translate-y-20 lg:translate-y-40"
              alt="contact background 2"
            />
          </div>
        </div>

        {/* --- Swordman (Right Image) --- */}
        <div
          ref={rightImageRef}
          className="absolute hidden sm:block md:right-10 md:top-1/2 lg:top-20 lg:w-80 sm:-top-40 left-1/2 -translate-x-1/2 md:translate-x-0"
        >
          <div className="relative w-60 md:w-72 lg:w-80">
            <ImageClipBox
              src={swordmanPartial}
              clipClass="absolute md:scale-125"
              alt="swordman partial"
            />
            <ImageClipBox
              src={swordmanFull}
              clipClass="sword-man-clip-path md:scale-125"
              alt="swordman"
            />
          </div>
        </div>

        {/* --- Text & CTA --- */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl px-4 sm:px-0">
          <p className="mb-6 font-general text-[10px] uppercase tracking-widest text-blue-200">
            Join Zentry
          </p>

          <AnimatedTitle
            title="let&#39;s b<b>u</b>ild the <br /> new era of <br /> g<b>a</b>ming t<b>o</b>gether."
            containerClass="special-font w-full !text-4xl sm:!text-5xl md:!text-[6rem] font-zentry !font-black !leading-[1] !text-center"
          />

          <Button
            title="contact us"
            containerClass="mt-10 cursor-pointer hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
