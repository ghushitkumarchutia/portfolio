import { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { IoClose } from "react-icons/io5";
import noiseTexture from "../assets/images/noise.webp";

const SKILL_CATEGORIES = [
  {
    label: "LANGUAGES",
    skills: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    label: "FRONTEND",
    skills: ["React", "Next.js", "Vite", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    label: "BACKEND & APIS",
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "REST APIs",
      "WebSockets",
      "GitHub webhooks",
    ],
  },
  {
    label: "DATA & MACHINE LEARNING",
    skills: [
      "PostgreSQL",
      "SQLite",
      "Redis",
      "Pinecone",
      "scikit-learn",
      "TF-IDF",
    ],
  },
  {
    label: "INFRASTRUCTURE & TOOLS",
    skills: ["Docker", "AWS EC2", "Terraform", "Linux", "Git", "Inngest"],
  },
];

const Skill = ({ onClose }) => {
  const { isDark } = useTheme();
  const [spinKey, setSpinKey] = useState(0);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const bg = isDark ? "bg-[#090909]" : "bg-[#f4f4f5]";
  const textLabel = isDark ? "text-[#666]" : "text-[#6b7680]";
  const pillClass = isDark
    ? "bg-[#1a1a1a] text-[#c2c2c2] hover:text-white"
    : "bg-[#fff] text-[#1a1a1a] hover:text-black shadow-[0_2px_8px_rgba(0,0,0,0.06)]";

  const separatorColor = isDark ? "bg-[#242424]" : "bg-[#e5e7eb]";
  const cardBorder = isDark ? "border-[#242424]" : "border-[#d1d5db]";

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
      className={`relative z-10 h-screen overflow-y-auto md:pt-4 md:px-4 pb-0 ${bg}`}
    >
      <div
        className='fixed inset-0 z-20 pointer-events-none'
        style={{
          backgroundImage: `url(${noiseTexture})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: isDark ? 0.05 : 0.04,
        }}
        aria-hidden='true'
      />

      <div
        className={`min-h-full md:rounded-t-[36px] pt-2.5 px-2.5 md:pt-[14.5px] md:px-[14.5px] pb-8 border-2 border-b-0 ${cardBorder} overflow-visible ${bg}`}
      >
        <button
          type='button'
          onClick={handleClose}
          aria-label='Close skills'
          className={`group absolute top-15 md:top-17.5 left-1/2 -translate-x-1/2 z-30 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer border-2 overflow-hidden ${isDark ? "border-[#333] hover:bg-neutral-600/15" : "border-[#d1d5db] hover:bg-black/5"} transition-colors`}
        >
          <IoClose
            key={spinKey}
            aria-hidden='true'
            className='w-5.75 h-5.75 text-[#8f8f8f] group-hover:text-white transition-all duration-500 ease-out animate-spin-once'
          />
        </button>

        <div className='max-w-225 mx-auto pt-30 md:pt-32 pb-8'>
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.label} className='mb-7 md:mb-10'>
              <div className='mb-5 md:mb-6 text-center'>
                <span
                  className={`text-[14px] md:text-[18px] font-dmsans-light tracking-[0.2em] uppercase ${textLabel}`}
                >
                  {category.label}
                </span>
                <div
                  className={`md:w-75 w-50 mx-auto h-[1.5px] ${separatorColor} mt-1.25`}
                ></div>
              </div>

              <div className='flex flex-wrap justify-center gap-2 md:gap-3'>
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-[13px] md:text-[16.5px] font-bricolage-light px-5 md:px-7 py-3 md:py-3.5 rounded-full transition-colors duration-300 ${pillClass}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
