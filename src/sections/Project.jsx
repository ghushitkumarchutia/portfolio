import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { IoClose } from "react-icons/io5";
import noiseTexture from "../assets/images/noise.webp";
import mergelensImage from "../assets/images/mergelens.png";
import sentinelDashboard from "../assets/images/sentinel-dashboard.png";
import triageImage from "../assets/images/triage.png";
import wendImage from "../assets/images/wend.png";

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
const Project = ({ onClose }) => {
  const { isDark } = useTheme();
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    setIsSpinning(true);
    const timer = setTimeout(() => setIsSpinning(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const bg = isDark ? "bg-[#090909]" : "bg-[#f4f4f5]";
  const textLabel = isDark ? "text-[#666]" : "text-[#6b7680]";
  const cardBorder = isDark ? "border-[#242424]" : "border-[#d1d5db]";
  const separatorColor = isDark ? "bg-[#242424]" : "bg-[#e5e7eb]";

  const cardBg = isDark ? "bg-[#141414]" : "bg-[#fff]";
  const cardTextTitle = isDark ? "text-white" : "text-[#1a1a1a]";
  const cardTextSubtitle = isDark ? "text-[#777]" : "text-[#666]";
  const pillBg = isDark ? "bg-[#1a1a1a]" : "bg-[#f4f4f5]";
  const pillText = isDark ? "text-[#777]" : "text-[#555]";

  const devProjects = [
    {
      title: "MergeLens",
      subtitle: "AI Pull Request Reviewer",
      description:
        "Reviews GitHub pull requests with repository context, then posts structured feedback back to the pull request.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Pinecone", "OpenRouter"],
      image: mergelensImage,
      link: "https://mergelens-zeta.vercel.app",
    },
    {
      title: "Sentinel",
      subtitle: "Service Availability Monitor",
      description:
        "A self-hosted monitor that reports service availability and latency, shows where checks fail, and tracks when endpoints recover.",
      tech: ["Python", "Flask", "PostgreSQL", "Docker", "Terraform"],
      image: sentinelDashboard,
      imageAlt:
        "Sentinel dashboard showing service health, availability, and latency",
      imagePosition: "object-top origin-top",
      link: "https://github.com/ghushitkumarchutia/sentinel",
    },
    {
      title: "IT Ticket Triage",
      subtitle: "Ticket Classification Prototype",
      description:
        "A local prototype that classifies support tickets into seven categories and suggests a team, leaving uncertain assignments for human review.",
      tech: ["Python", "scikit-learn", "TF-IDF", "Streamlit", "SQLite"],
      image: triageImage,
      link: "https://github.com/ghushitkumarchutia/triage",
    },
    {
      title: "Wend",
      subtitle: "Collaborative Group Travel Planner",
      description:
        "A group travel planning app with a React client, admin portal, Express API, and background processing.",
      tech: ["React", "TypeScript", "Express", "PostgreSQL", "Socket.IO"],
      image: wendImage,
      link: "https://wend-dusky.vercel.app",
    },
  ];

  const uiuxProjects = [
    // {
    //   title: "Mobile Banking App",
    //   subtitle: "UI/UX Design",
    //   description: "Modern banking app design with intuitive user experience.",
    //   tech: ["Figma", "Prototyping"],
    //   image: "src/assets/images/mobile-banking.png",
    //   link: "#",
    // },
    // {
    //   title: "E-commerce Redesign",
    //   subtitle: "Web Design",
    //   description: "Complete UI overhaul for an e-commerce platform.",
    //   tech: ["Figma", "UI Design"],
    //   image:
    //     "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    //   link: "#",
    // },
    // {
    //   title: "Dashboard Concept",
    //   subtitle: "SaaS Design",
    //   description: "Analytics dashboard design for SaaS applications.",
    //   tech: ["Figma", "Design System"],
    //   image:
    //     "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    //   link: "#",
    // },
    // {
    //   title: "Travel App Concept",
    //   subtitle: "Mobile Design",
    //   description: "Travel booking app with immersive visual design.",
    //   tech: ["Figma", "Mobile UI"],
    //   image:
    //     "https://i.pinimg.com/1200x/81/e4/59/81e459e6e4edd29d22165441d1071d0e.jpg",
    //   link: "#",
    // },
  ];

  const handleClose = () => {
    setIsSpinning(true);
    setTimeout(() => {
      onClose();
    }, 400);
  };

  const ProjectCard = ({ project }) => (
    <a
      href={project.link}
      target='_blank'
      rel='noopener noreferrer'
      className='group flex min-w-0'
    >
      <div
        className={`flex w-full flex-col ${cardBg} rounded-[24px] md:rounded-[30px] border ${cardBorder} p-[12px] md:p-[17px] transition-colors duration-300`}
      >
        <div className='rounded-[15px] md:rounded-[17px] overflow-hidden aspect-16/10 relative shrink-0'>
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            className={`w-full h-full object-cover ${project.imagePosition ?? ""} md:scale-105 md:group-hover:scale-100 transition-transform duration-600 ease-in-out`}
          />
          <div
            className='absolute inset-0 z-10 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-600 ease-in-out'
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.5) 25%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 70%)",
            }}
          />
          <div className='absolute bottom-0 left-0 right-0 z-20 px-3 md:px-5 py-3 md:py-4 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-600 ease-in-out'>
            <p className='text-[14px] md:text-[20px] font-bricolage-light text-white/90 leading-snug'>
              {project.description}
            </p>
          </div>
        </div>

        <div className='flex flex-1 flex-col pt-3 md:pt-5 px-1 md:pb-[5px]'>
          <div>
            <h3
              className={`text-[18px] md:text-[22px] font-dmsans-light ${cardTextTitle} leading-tight truncate transition-colors duration-300`}
            >
              {project.title}
            </h3>
            <p
              className={`text-[14px] md:text-[16px] font-bricolage-light mt-1.5 ${cardTextSubtitle} transition-colors duration-300`}
            >
              {project.subtitle}
            </p>
          </div>
          <div className='mt-auto flex items-end justify-between gap-2 pt-1'>
            <div className='flex flex-wrap gap-1.5 md:gap-2 flex-1'>
              {project.tech.map((item, idx) => (
                <span
                  key={idx}
                  className={`text-[10px] md:text-[12px] font-bricolage-light px-[10px] py-[3px] rounded-[8px] ${pillBg} ${pillText} transition-colors duration-300`}
                >
                  {item}
                </span>
              ))}
            </div>
            <div
              className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center border-[1.4px] ${cardBorder} overflow-hidden relative shrink-0 -mt-3 transition-colors duration-300`}
            >
              <span
                className={`hidden md:block w-5 h-5 absolute text-[#666] group-hover:${isDark ? "text-white" : "text-black"} transition-all duration-500 ease-out group-hover:translate-x-10 group-hover:-translate-y-10`}
              >
                <ArrowIcon className='w-full h-full' />
              </span>
              <span
                className={`hidden md:block w-5 h-5 absolute text-[#666] group-hover:${isDark ? "text-white" : "text-black"} transition-all duration-500 ease-out -translate-x-10 translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0`}
              >
                <ArrowIcon className='w-full h-full' />
              </span>
              <span
                className={`md:hidden w-5 h-5 ${isDark ? "text-white" : "text-black"}`}
              >
                <ArrowIcon className='w-full h-full' />
              </span>
            </div>
          </div>
        </div>
      </div>
    </a>
  );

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
        className={`min-h-full md:rounded-t-[36px] pt-[10px] px-[10px] md:pt-[14.5px] md:px-[14.5px] pb-8 border-2 border-b-0 ${cardBorder} overflow-visible ${bg}`}
      >
        <button
          onClick={handleClose}
          className={`group absolute top-[60px] md:top-[70px] left-1/2 -translate-x-1/2 z-30 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer border-2 overflow-hidden ${isDark ? "border-[#333] hover:bg-neutral-600/15" : "border-[#d1d5db] hover:bg-black/5"} transition-colors`}
        >
          <IoClose
            className={`w-[23px] h-[23px] text-[#8f8f8f] group-hover:text-white transition-all duration-500 ease-out ${isSpinning ? "animate-spin-once" : ""}`}
          />
        </button>

        <div className='max-w-[1160px] mx-auto pt-[120px] md:pt-32 pb-8'>
          <div className='mb-12 md:mb-16'>
            <div className='mb-6 md:mb-8 text-center'>
              <span
                className={`text-[13px] md:text-[22px] font-dmsans-light tracking-[0.2em] uppercase ${textLabel}`}
              >
                DEVELOPMENT PROJECTS
              </span>
              <div
                className={`w-full h-[1.5px] ${separatorColor} mt-[10px]`}
              ></div>
            </div>

            <div className='grid auto-rows-fr grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6'>
              {devProjects.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>

          <div>
            <div className='mb-6 md:mb-8 text-center'>
              {/* <span
                className={`text-[13px] md:text-[22px] font-dmsans-light tracking-[0.2em] uppercase ${textLabel}`}
              >
                UI/UX DESIGN PROJECTS
              </span>
              <div
                className={`w-full h-[1.5px] ${separatorColor} mt-[10px]`}
              ></div> */}
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6'>
              {uiuxProjects.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
