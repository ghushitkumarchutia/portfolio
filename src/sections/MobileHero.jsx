import { createElement, memo, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import {
  FaXTwitter,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { IoMoon, IoSunny } from "react-icons/io5";
import { IoCopyOutline } from "react-icons/io5";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
} from "react-icons/si";
import noiseTexture from "../assets/images/noise.webp";
import profile from "../assets/images/profile.webp";
import projects from "../assets/images/projects.webp";

const ArrowIcon = ({ className = "" }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 256 256'
    className={className}
    fill='currentColor'
  >
    <path d='M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z' />
  </svg>
);

const MOBILE_DEVELOPER_SKILLS = [
  { Icon: SiReact, color: "text-[#61DAFB]" },
  { Icon: SiNextdotjs, color: "text-[#8A8A8A]" },
  { Icon: SiTypescript, color: "text-[#3178C6]" },
  { Icon: SiNodedotjs, color: "text-[#339933]" },
  { Icon: SiPython, color: "text-[#3776AB]" },
  { Icon: SiPostgresql, color: "text-[#4169E1]" },
];

const DUPLICATED_MOBILE_DEVELOPER_SKILLS = Array(10)
  .fill(MOBILE_DEVELOPER_SKILLS)
  .flat();

const MobileDeveloperSkillsMarquee = memo(
  function MobileDeveloperSkillsMarquee({ isDark }) {
    return (
      <div className='flex-1 w-[95%] flex items-center justify-center relative overflow-hidden'>
        <div className='marquee marquee-mask w-full'>
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              className='marquee__content gap-4 pr-4'
              aria-hidden={copyIndex === 1 ? true : undefined}
            >
              {DUPLICATED_MOBILE_DEVELOPER_SKILLS.map(
                ({ Icon, color }, index) => (
                  <div
                    key={index}
                    className={[
                      "w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300",
                      isDark
                        ? "bg-[#252525]"
                        : "bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]",
                    ].join(" ")}
                  >
                    {createElement(Icon, {
                      className: ["w-7 h-7", color].join(" "),
                    })}
                  </div>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    );
  },
);

const MobileHero = ({ onShowAbout, onShowProject, onShowSkill }) => {
  const { isDark, toggleTheme } = useTheme();
  const [emailCopied, setEmailCopied] = useState(false);

  const myEmail = "ghushitchutia@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(myEmail);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 4000);
  };

  const bg = isDark ? "bg-[#090909]" : "bg-[#f4f4f5]";
  const cardDark = "bg-[#141414] text-white";
  const cardLight = "bg-[#fff] text-[#1a1a1a]";
  const card = isDark ? cardDark : cardLight;
  const cardBorder = isDark ? "border-[#242424]" : "border-[#d1d5db]";
  const textLabel = isDark ? "text-[#666]" : "text-[#6b7680]";

  return (
    <section className={`relative z-10 min-h-screen p-2 ${bg}`}>
      <div
        className='absolute inset-0 z-20 pointer-events-none'
        style={{
          backgroundImage: `url(${noiseTexture})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.05,
        }}
        aria-hidden='true'
      />

      <div className={`space-y-2.5`}>
        <div className={`rounded-[34px] overflow-hidden aspect-square ${card}`}>
          <img
            src={profile}
            alt='Profile'
            className='w-full h-full object-cover'
          />
        </div>
        <div
          className={`rounded-[30px] px-9 py-10 flex flex-col justify-center border ${cardBorder} ${card}`}
        >
          <h1 className='text-[30px] font-dmsans mb-1'>Hi, I'm Ghushit ⎯</h1>
        </div>
        <div
          onClick={onShowAbout}
          className={`border ${cardBorder} rounded-[30px] pt-7.5 pr-4 pb-4 pl-8 flex flex-col justify-between group transition-colors duration-150 ${isDark ? "hover:bg-white/5" : ""} ${card}`}
        >
          <span
            className={`text-[20px] tracking-[0.2em] font-dmsans-light uppercase ${textLabel}`}
          >
            ABOUT
          </span>
          <p className='text-[23px] font-bricolage-light leading-snug my-4'>
            I build web apps and think through how a change in one part affects
            the rest.
          </p>
          <div className='flex justify-end'>
            <button
              onClick={onShowAbout}
              className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer border-[1.8px] overflow-hidden relative ${isDark ? "border-[#333]" : "border-[#d1d5db]"} transition-colors`}
            >
              <span className='w-5 h-5 absolute transition-transform duration-500 ease-out group-hover:translate-x-8 group-hover:-translate-y-8'>
                <ArrowIcon className='w-full h-full' />
              </span>
              <span className='w-5 h-5 absolute transition-transform duration-500 ease-out -translate-x-8 translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0'>
                <ArrowIcon className='w-full h-full' />
              </span>
            </button>
          </div>
        </div>
        <div className='grid grid-cols-[1fr_auto] gap-2.5'>
          <div
            onClick={onShowSkill}
            className={`border ${cardBorder} rounded-[25px] p-5 h-40 flex flex-col items-center overflow-hidden cursor-pointer group ${card}`}
          >
            <span
              className={`text-[17px] tracking-wide font-dmsans-light uppercase mb-2 ${textLabel}`}
            >
              Click to view all
            </span>
            <MobileDeveloperSkillsMarquee isDark={isDark} />
          </div>

          <div
            className={`border ${cardBorder} rounded-[25px] w-30 h-40 flex items-center justify-center cursor-pointer ${card}`}
            onClick={toggleTheme}
          >
            <div
              className={`w-20 h-11 rounded-full px-1 relative flex items-center transition-colors duration-500 border-[1.7px] ${isDark ? "bg-[#252525] border-[#444]" : "bg-[#d0d0d0] border-[#b0b0b0]"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center bg-[#0a0a0a] transition-all duration-500 ease-in-out ${isDark ? "ml-0" : "ml-9"}`}
              >
                <IoMoon
                  className={`w-4 h-4 text-[#d4c896] absolute transition-all duration-300 ease-out ${isDark ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                />
                <IoSunny
                  className={`w-4 h-4 text-[#d4c896] absolute transition-all duration-300 ease-out ${isDark ? "opacity-0 scale-0" : "opacity-100 scale-100"}`}
                />
              </div>
            </div>
          </div>
        </div>
        <div
          onClick={onShowProject}
          className={`rounded-[34px] overflow-hidden relative group cursor-pointer aspect-[1.5/1] ${card}`}
        >
          <img
            src={projects}
            alt='Projects'
            className='w-full h-full object-cover scale-105 transition-transform duration-600 ease-in-out group-hover:scale-100'
          />
          <div
            className='absolute inset-0 z-10'
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.6) 15%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0) 50%)",
            }}
          />
          <div className='absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between pl-7 pr-4 py-6'>
            <span className='text-[24px] font-dmsans-light text-white'>
              Click & view projects
            </span>
            <div className='w-9 h-9 flex items-center justify-center'>
              <span className='w-5 h-5 text-white rotate-45'>
                <ArrowIcon className='w-full h-full' />
              </span>
            </div>
          </div>
        </div>
        <div
          className={`border ${cardBorder} rounded-[30px] p-7 flex flex-col justify-between ${card}`}
        >
          <div>
            <span
              className={`text-[18px] tracking-[0.2em] font-dmsans-light uppercase ${textLabel}`}
            >
              GET IN TOUCH
            </span>
            <h3 className='text-[23px] font-bricolage-light mt-3 leading-snug mb-6'>
              Have an idea? Let's bring it to life together.
            </h3>
          </div>
          <button
            onClick={handleCopyEmail}
            className={`w-full flex items-center justify-between px-5 py-4 rounded-[17px] border cursor-pointer transition-all duration-300 font-dmsans-light ${
              emailCopied
                ? isDark
                  ? "border-green-500 bg-green-500/10"
                  : "border-green-500 bg-green-50"
                : isDark
                  ? "border-[#333] hover:border-[#444]"
                  : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <span
              className={`text-[18px] font-dmsans-light ${emailCopied ? "text-green-500" : ""}`}
            >
              {emailCopied ? "Copied!" : myEmail}
            </span>
            {emailCopied ? (
              <span className='text-green-500 text-sm'>✓</span>
            ) : (
              <IoCopyOutline className='w-4.5 h-4.5 opacity-100' />
            )}
          </button>
        </div>
        <div className={`rounded-[34px]`}>
          <div className='grid grid-cols-5 gap-2'>
            <a
              href='https://www.linkedin.com/in/ghushitkumarchutia/'
              className={`aspect-square flex items-center justify-center border rounded-[18px] transition-all duration-200 ${isDark ? "bg-[#1a1a1a]" : "bg-white"} ${cardBorder}`}
            >
              <FaLinkedinIn
                className={`w-7 h-7 ${isDark ? "text-white/80" : "text-[#1a1a1a]"}`}
              />
            </a>
            <a
              href='https://github.com/ghushitkumarchutia'
              className={`aspect-square flex items-center justify-center border rounded-[18px] transition-all duration-200 ${isDark ? "bg-[#1a1a1a]" : "bg-white"} ${cardBorder}`}
            >
              <FaGithub
                className={`w-7 h-7 ${isDark ? "text-white/80" : "text-[#1a1a1a]"}`}
              />
            </a>
            <a
              href='mailto:ghushitchutia@gmail.com'
              className={`aspect-square flex items-center justify-center border rounded-[18px] transition-all duration-200 ${isDark ? "bg-[#1a1a1a]" : "bg-white"} ${cardBorder}`}
            >
              <HiOutlineMail
                className={`w-8 h-8 ${isDark ? "text-white/80" : "text-[#1a1a1a]"}`}
              />
            </a>
            <a
              href='https://www.instagram.com/ghushittt/'
              className={`aspect-square flex items-center justify-center border rounded-[18px] transition-all duration-200 ${isDark ? "bg-[#1a1a1a]" : "bg-white"} ${cardBorder}`}
            >
              <FaInstagram
                className={`w-7 h-7 ${isDark ? "text-white/80" : "text-[#1a1a1a]"}`}
              />
            </a>
            <a
              href='#'
              className={`aspect-square flex items-center justify-center border rounded-[18px] transition-all duration-200 ${isDark ? "bg-[#1a1a1a]" : "bg-white"} ${cardBorder}`}
            >
              <FaXTwitter
                className={`w-7 h-7 ${isDark ? "text-white/80" : "text-[#1a1a1a]"}`}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileHero;
