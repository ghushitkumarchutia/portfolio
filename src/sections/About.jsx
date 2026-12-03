import { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { IoClose, IoChevronBack, IoChevronForward } from "react-icons/io5";
import noiseTexture from "../assets/images/noise.webp";
import pic1 from "../assets/images/pic1.webp";
import pic2 from "../assets/images/pic2.webp";
import pic3 from "../assets/images/pic3.webp";

const PORTFOLIO_IMAGES = [pic1, pic2, pic3];

const EXPERIENCE = [
  {
    role: "Full-Stack Developer",
    company: "Freelance",
    year: "2024 - Present",
  },
];

const About = ({ onClose }) => {
  const { isDark } = useTheme();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [spinKey, setSpinKey] = useState(0);
  const closeTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

  const bg = isDark ? "bg-[#090909]" : "bg-[#f4f4f5]";
  const cardDark = "bg-[#141414] text-white";
  const cardLight = "bg-[#fff] text-[#1a1a1a]";
  const card = isDark ? cardDark : cardLight;
  const cardBorder = isDark ? "border-[#242424]" : "border-[#d1d5db]";
  const textMuted = isDark ? "text-[#666]" : "text-[#6b7680]";
  const textLabel = isDark ? "text-[#666]" : "text-[#6b7680]";

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % PORTFOLIO_IMAGES.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + PORTFOLIO_IMAGES.length) % PORTFOLIO_IMAGES.length,
    );
  };

  const handleClose = () => {
    if (closeTimerRef.current !== null) return;

    setSpinKey((key) => key + 1);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      onClose();
    }, 400);
  };

  return (
    <section
      className={`relative z-10 h-screen overflow-y-auto lg:overflow-hidden md:pt-4 md:px-4 pb-0 ${bg}`}
    >
      <div
        className='fixed inset-0 z-20 pointer-events-none'
        style={{
          backgroundImage: `url(${noiseTexture})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.05,
        }}
        aria-hidden='true'
      />

      <div
        className={`min-h-full lg:h-full md:rounded-t-[36px] pt-2.5 px-2.5 md:pt-[14.5px] md:px-[14.5px] pb-0 border-2 border-b-0 ${cardBorder} overflow-visible lg:overflow-hidden`}
      >
        <button
          type='button'
          onClick={handleClose}
          aria-label='Close about section'
          className={`group absolute top-10 md:top-17.5 left-1/2 -translate-x-1/2 z-30 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer border-2 overflow-hidden ${isDark ? "border-[#333] hover:bg-neutral-600/15" : "border-[#d1d5db] hover:bg-black/5"} transition-colors`}
        >
          <IoClose
            key={spinKey}
            aria-hidden='true'
            className='w-5.75 h-5.75 text-[#8f8f8f] group-hover:text-white transition-all duration-500 ease-out animate-spin-once'
          />
        </button>

        <div className='max-w-290 mx-auto grid grid-cols-1 lg:grid-cols-2 md:gap-3 gap-[10.5px] pt-27.5 lg:pt-36 pb-0 lg:h-full'>
          <div
            className={`border ${cardBorder} rounded-[22px] md:rounded-t-[27.5px] lg:rounded-b-none p-6 lg:p-8 flex flex-col ${card}`}
          >
            <h2 className='text-[26px] lg:text-[32px] font-dmsans mb-4'>
              What I'm about?
            </h2>

            <div
              className={`w-full h-px mb-5 md:mb-6 ${isDark ? "bg-[#242424]" : "bg-[#e5e7eb]"}`}
            ></div>
            <div className='mb-4'>
              <span
                className={`text-[14px] lg:text-[16px] font-dmsans-light tracking-[0.2em] uppercase ${textLabel}`}
              >
                MY STORY
              </span>
              <p
                className={`text-[16px] lg:text-[19px] font-bricolage-light tracking-wider mt-2`}
              >
                I'm Ghushit Kumar Chutia, from Assam, India. I started with
                backend development because I wanted to understand what happens
                after a request leaves the browser. Once I began building
                interfaces too, I saw how choices about data and logic shape
                what people can do on screen.
              </p>
            </div>

            <div className='mb-5 md:mb-6'>
              <span
                className={`text-[14px] lg:text-[16px] font-dmsans-light tracking-[0.2em] uppercase ${textLabel}`}
              >
                WHAT I DO NOW
              </span>
              <p
                className={`text-[16px] lg:text-[19px] font-bricolage-light tracking-wider mt-2`}
              >
                I build web applications that help people make sense of
                information and decide what to do next. When a system makes a
                suggestion, I think about what evidence it can show and when it
                should leave the decision to the person using it.
              </p>
            </div>
          </div>

          <div className='flex flex-col lg:grid lg:grid-rows-[1.2fr_1fr] md:gap-3 gap-[10.5px] lg:h-full lg:overflow-hidden'>
            <div className='grid grid-cols-[1.35fr_1fr] lg:grid-cols-2 gap-[10.5px] md:gap-3 min-h-62.5 lg:min-h-0'>
              <div
                className={`rounded-[20px] md:rounded-[27.5px] overflow-hidden relative ${card}`}
              >
                <img
                  src={PORTFOLIO_IMAGES[currentImageIndex]}
                  alt={`Personal photo ${currentImageIndex + 1}`}
                  className='w-full h-full object-cover'
                />

                <button
                  type='button'
                  onClick={prevImage}
                  aria-label='Show previous photo'
                  className='absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-black/25 backdrop-blur-sm flex items-center justify-center cursor-pointer active:scale-95 transition-transform duration-150'
                >
                  <IoChevronBack
                    aria-hidden='true'
                    className='w-4 h-4 lg:w-5 lg:h-5 text-white/90'
                  />
                </button>
                <button
                  type='button'
                  onClick={nextImage}
                  aria-label='Show next photo'
                  className='absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-black/25 backdrop-blur-sm flex items-center justify-center cursor-pointer active:scale-95 transition-transform duration-150'
                >
                  <IoChevronForward
                    aria-hidden='true'
                    className='w-4 h-4 lg:w-5 lg:h-5 text-white/90'
                  />
                </button>

                <div
                  className='absolute bottom-4 lg:bottom-5 left-1/2 -translate-x-1/2 px-2.75 py-1.75 rounded-full flex gap-2 lg:gap-2.5'
                  style={{
                    background: "rgba(0, 0, 0, 0.15)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                  }}
                >
                  {PORTFOLIO_IMAGES.map((image, index) => (
                    <button
                      key={image}
                      type='button'
                      onClick={() => setCurrentImageIndex(index)}
                      aria-label={`Show photo ${index + 1}`}
                      aria-pressed={currentImageIndex === index}
                      className={`w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full transition-all duration-300 ${
                        currentImageIndex === index
                          ? "bg-white scale-110"
                          : "bg-white/40 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className='grid grid-rows-[0.8fr_1fr] md:grid-rows-2 gap-2 md:gap-3 h-full'>
                <a
                  href='https://drive.google.com/file/d/1W5NIDkp_Bvs18hyd0mpS_9KAfhdmqx-O/view?usp=sharing'
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`border ${cardBorder} rounded-[20px] md:rounded-[27.5px] p-3 lg:p-6 flex flex-col items-center justify-center gap-2 lg:gap-3 cursor-pointer ${card} hover:bg-white/5`}
                >
                  <span
                    className={`text-[12px] lg:text-[18px] font-dmsans-light tracking-[0.15em] md:tracking-[0.2em] uppercase mb-2 md:mb-4`}
                  >
                    VIEW MY CV
                  </span>
                  <div
                    className={`w-9 h-9 md:w-12 md:h-12 rounded-full flex items-center justify-center border ${isDark ? "border-[#333] group-hover:border-[#555]" : "border-[#d1d5db]"} transition-all`}
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className='w-4 h-4 lg:w-5 lg:h-5'
                    >
                      <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
                      <circle cx='12' cy='12' r='3' />
                    </svg>
                  </div>
                </a>

                <div
                  className={`border ${cardBorder} rounded-[20px] md:rounded-[27.5px] p-3 md:p-6 flex flex-col ${card}`}
                >
                  <span
                    className={`text-[11px] lg:text-[14px] font-dmsans-light tracking-[0.2em] uppercase ${textLabel}`}
                  >
                    CURRENTLY
                  </span>
                  <div className='flex-1 flex flex-col justify-center'>
                    <h3 className='text-[14px] lg:text-[18px] font-bricolage-light mt-2'>
                      4th year, B.Tech CSE
                    </h3>
                    <p
                      className={`text-[11.5px] lg:text-[14.5px] font-bricolage-light mt-1 ${textMuted}`}
                    >
                      Lovely Professional University
                    </p>
                    <p
                      className={`text-[11.5px] lg:text-[14.5px] font-bricolage-light mt-1 ${textLabel}`}
                    >
                      2023 — Present
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`border ${cardBorder} rounded-t-[22px] md:rounded-t-[27.5px] px-5 lg:px-8 py-5 lg:py-7 ${card}`}
            >
              <span
                className={`text-[14px] lg:text-[16px] font-dmsans-light tracking-[0.2em] uppercase ${textLabel}`}
              >
                EXPERIENCE
              </span>

              <div className='mt-3.5 md:mt-5 space-y-3 lg:space-y-4'>
                {EXPERIENCE.map((exp) => (
                  <div
                    key={`${exp.role}-${exp.company}`}
                    className='flex items-center justify-between'
                  >
                    <span className='text-[14px] lg:text-[18px] font-bricolage-light whitespace-nowrap'>
                      {exp.role} at {exp.company}
                    </span>
                    <div
                      className={`flex-1 mx-2 lg:mx-4 border-b-[1.4px] ${isDark ? "border-[#333]" : "border-[#e5e7eb]"}`}
                    />
                    <span
                      className={`text-[14px] lg:text-[18px] font-bricolage-light whitespace-nowrap ${textMuted}`}
                    >
                      {exp.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
