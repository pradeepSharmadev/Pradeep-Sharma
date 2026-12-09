import React from "react";
import Image from "next/image";
import projectImage from "@/public/images/works/portfolio-mockup.png";
import apnaStoreImage from "@/public/images/works/apna-store-mockup.png";
import internFreeImage from "@/public/images/works/internfree-mockup.png";
import birthdayWisherImage from "@/public/images/works/bday-presence-mockup.png";
import digitalClockImage from "@/public/images/works/digital-clock-mockup.png";
import rippleConnectImage from "@/public/images/works/rippleconnect.png";
import oldPortfolio from "@/public/images/works/oldPortfolio.png";

const Works = () => {
  return (
    <section
      className="section-padding bg-[var(--bg-color)] border-y border-[var(--border-color)]"
      id="portfolio"
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl serif-font">Selected Work</h2>
            <p className="text-[var(--text-muted)] font-light text-lg">
              A collection of products, systems, and experiments I've built.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-24">
          {/* InternFree Platform */}
          <div className="project-card group cursor-pointer">
            <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#F0F5FC] via-[#E4EDF8] to-[#DCE7F4] p-6 sm:p-8 flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#B8D0EE]/30 blur-[90px]" />
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#F6C9A9]/25 blur-[90px]" />

              {/* Project image */}
              <Image
                src={internFreeImage}
                alt="InternFree full-stack hiring ecosystem platform | Pradeep Sharma | Full-Stack Web Application"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(30,58,95,0.18)] group-hover:drop-shadow-[0_20px_30px_rgba(30,58,95,0.25)] transition-all duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  MERN Stack
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Cloudinary
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Socket.IO
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  WebRTC
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Razorpay
                </span>
              </div>
              <h3 className="text-3xl serif-font">
                InternFree - Hiring Ecosystem
              </h3>

              <p className="text-[var(--text-muted)] font-light max-w-md">
                A full-stack platform connecting vetted Talents with real
                employers, built with the MERN stack. Features real-time
                communication using Socket.IO and WebRTC, talent matching,
                authentication, and Razorpay payments with webhook integration.
                Currently in beta.
              </p>
              <div className="flex gap-4 pt-8 text-[var(--text-main)]">
                {/* <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="#"
                >
                  View Case Study
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a> */}
                <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://internfree.in/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit Live Site
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
          {/* E-Commerce Platform */}
          <div className="project-card group cursor-pointer md:mt-32">
            <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#FFF8EF] via-[#F3E3D2] to-[#E8CDB7] p-6 sm:p-8 flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#E8C5A5]/40 blur-[90px]" />
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#D9AE91]/30 blur-[90px]" />

              {/* Project image */}
              <Image
                src={apnaStoreImage}
                alt="Apna Store E-commerce Platform"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(100,65,40,0.18)] group-hover:drop-shadow-[0_20px_30px_rgba(100,65,40,0.25)] transition-all duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  MERN Stack
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Razorpay
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Webhooks
                </span>
              </div>
              <h3 className="text-3xl serif-font">E-Commerce Platform</h3>
              <p className="text-[var(--text-muted)] font-light max-w-md">
                A full-stack e-commerce platform that streamlines the shopping
                experience with a modern interface, seamless checkout, and
                robust inventory management.
              </p>
              <div className="flex gap-4 pt-8 text-[var(--text-main)]">
                {/* <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="#"
                >
                  View Case Study
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a> */}
                <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://apna-shop-store.vercel.app/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit Live Site
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Chat Platform */}
          <div className="project-card group cursor-pointer">
            <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#F5F0FA] via-[#EAE0F1] to-[#E5D7E8] p-6 sm:p-8 flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#D5BCE5]/30 blur-[90px]" />
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#C9A9CF]/25 blur-[90px]" />

              {/* Project image */}
              <Image
                src={rippleConnectImage}
                alt="Ripple responsive real-time communication platform"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(70,45,85,0.18)] group-hover:drop-shadow-[0_20px_30px_rgba(70,45,85,0.25)] transition-all duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Clone of WhatsApp
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Real-Time Chat
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  MERN Stack
                </span>
              </div>

              <h3 className="text-3xl serif-font">Communication Platform</h3>

              <p className="text-[var(--text-muted)] font-light max-w-md">
                A modern communication platform inspired by real-time messaging
                applications, featuring a responsive interface for instant
                messaging and high-quality video calls. Built with the MERN
                stack, with frontend development completed and backend
                integration currently in progress.
              </p>

              <div className="flex gap-4 pt-8 text-[var(--text-main)]">
                {/* <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="#"
                >
                  View Case Study
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a> */}
                <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://ripple-kin.vercel.app/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit Live Site
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
          {/* Digital Clock Platform */}
          <div className="project-card group cursor-pointer  md:mt-32">
            <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#EAF8F4] via-[#E5F1F8] to-[#DCEAF3] p-6 sm:p-8 flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#A7E5D2]/35 blur-[90px]" />
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#9CC9E8]/30 blur-[90px]" />

              {/* Project image */}
              <Image
                src={digitalClockImage}
                alt="Digital Clock Pro responsive website, browser extension and desktop application"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(30,65,75,0.18)] group-hover:drop-shadow-[0_20px_30px_rgba(30,65,75,0.25)] transition-all duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  HTML5
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  CSS3
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  JavaScript
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  PWA
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Electron
                </span>
              </div>

              <h3 className="text-3xl serif-font">Digital Clock</h3>

              <p className="text-[var(--text-muted)] font-light max-w-md">
                A customizable, distraction-free digital clock with personalized
                typography, colors, time zones, and fullscreen mode. Built with
                vanilla JavaScript and available as a website, browser
                extension, PWA, and downloadable desktop application using
                Electron.
              </p>

              <div className="flex gap-4 pt-8 text-[var(--text-main)]">
                {/* <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://github.com/pradeep-sharma/portfolio"
                  rel="noopener noreferrer"
                >
                  View Github Repository
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a> */}

                <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://digital-clock-pro.vercel.app/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit Live Site
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Birthday Wisher */}
          <div className="project-card group cursor-pointer">
            <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#FAF7F0] via-[#F1E9DC] to-[#E9D8C8] p-6 sm:p-8 flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#D9BBA5]/30 blur-[90px]" />
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#C99A7B]/25 blur-[90px]" />

              {/* Project image */}
              <Image
                src={birthdayWisherImage}
                alt="Birthday Presence responsive birthday gallery website"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(100,65,40,0.18)] group-hover:drop-shadow-[0_20px_30px_rgba(100,65,40,0.25)] transition-all duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  HTML5
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  CSS3
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  JavaScript
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Responsive Design
                </span>
              </div>
              <h3 className="text-3xl serif-font">Birthday Presence Gallery</h3>

              <p className="text-[var(--text-muted)] font-light max-w-md">
                A personalized birthday experience featuring an elegant landing
                page and photo gallery. Designed with modern layouts,
                interactive elements, custom CSS styling, and responsive design
                using HTML, CSS, and JavaScript.
              </p>
              <div className="flex gap-4 pt-8 text-[var(--text-main)]">
                {/* <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="#"
                >
                  View Case Study
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a> */}
                <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://birthday-presence.vercel.app/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit Live Site
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
          {/* Portfolio New Platform */}
          <div className="project-card group cursor-pointer  md:mt-32">
            <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#FFF1EE] via-[#FADBD7] to-[#F5C9C2] p-6 sm:p-8 flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#F3B5AA]/35 blur-[90px]" />
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#ECA38E]/30 blur-[90px]" />

              {/* Project image */}
              <Image
                src={oldPortfolio}
                alt="Earlier version of Pradeep Sharma's personal portfolio website"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(130,65,50,0.18)] group-hover:drop-shadow-[0_20px_30px_rgba(130,65,50,0.25)] transition-all duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  React.js
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
                  Tailwind CSS
                </span>
              </div>

              <h3 className="text-3xl serif-font">First Portfolio</h3>

              <p className="text-[var(--text-muted)] font-light max-w-md">
                An earlier version of my personal portfolio, built with React.js
                and Tailwind CSS to showcase my profile, skills, services, and
                development projects through a responsive web experience.
              </p>
              <div className="flex gap-4 pt-8 text-[var(--text-main)]">
                {/* <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://github.com/pradeep-sharma/portfolio"
                  rel="noopener noreferrer"
                >
                  View Github Repository
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a> */}

                <a
                  className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
                  href="https://pradeep-kumar-sharma.vercel.app/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit Live Site
                  <span className="material-symbols-outlined !text-sm">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;

// {
//   /* Portfolio New Platform */
// }
// <div className="project-card group cursor-pointer  md:mt-32">
//   <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#F8FAFC] via-[#EDF1F5] to-[#DCE4EB] p-6 sm:p-8 flex items-center justify-center">
//     {/* Background glow */}
//     <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#CBD5E1]/40 blur-[90px]" />
//     <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#B8C7D9]/40 blur-[90px]" />

//     {/* Project image */}
//     <Image
//       src={projectImage}
//       alt="Pradeep Sharma portfolio website built with Next.js, Tailwind CSS, and Resend"
//       className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(30,41,59,0.20)] group-hover:drop-shadow-[0_20px_30px_rgba(30,41,59,0.28)] transition-all duration-500 group-hover:scale-[1.02]"
//     />
//   </div>

//   <div className="space-y-2">
//     <div className="flex items-center gap-3">
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Next.js
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Tailwind CSS
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Resend
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Responsive Design
//       </span>
//     </div>

//     <h3 className="text-3xl serif-font">Portfolio Website</h3>

//     <p className="text-[var(--text-muted)] font-light max-w-md">
//       A personal portfolio website built with Next.js, focused on clean UI,
//       thoughtful design. Integrated Resend for handling contact form emails,
//       making it easy for visitors to get in touch.
//     </p>

//     <div className="flex gap-4 pt-8 text-[var(--text-main)]">
//       {/* <a
//                   className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//                   href="https://github.com/pradeep-sharma/portfolio"
//                   rel="noopener noreferrer"
//                 >
//                   View Github Repository
//                   <span className="material-symbols-outlined !text-sm">
//                     arrow_outward
//                   </span>
//                 </a> */}

//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="https://pradeep-sharma.vercel.app/"
//         rel="noopener noreferrer"
//         target="_blank"
//       >
//         Visit Live Site
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//     </div>
//   </div>
// </div>;


// {
//   /* Communication Platform */
// }
// <div className="project-card group cursor-pointer">
//   <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-[var(--border-color)] bg-gradient-to-br from-[#F8FAFF] via-[#E8EAFE] to-[#DCD6FF] p-6 sm:p-8 flex items-center justify-center">
//     {/* Background glow */}
//     <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#C9C5FF]/40 blur-[90px]" />
//     <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#BDB5FF]/40 blur-[90px]" />

//     {/* Project image */}
//     <Image
//       src={projectImage}
//       alt="Communication full stack web application built by Pradeep Sharma"
//       className="relative z-10 w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(55,48,120,0.20)] group-hover:drop-shadow-[0_20px_30px_rgba(55,48,120,0.28)] transition-all duration-500 group-hover:scale-[1.02]"
//     />
//   </div>

//   <div className="space-y-2">
//     <div className="flex items-center gap-3">
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Real-Time
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Socket.IO
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         WebRTC
//       </span>
//     </div>

//     <h3 className="text-3xl serif-font">Communication Platform</h3>

//     <p className="text-[var(--text-muted)] font-light max-w-md">
//       A real-time communication platform enabling instant messaging, presence,
//       and peer-to-peer audio/video communication between users.
//     </p>

//     <div className="flex gap-4 pt-8 text-[var(--text-main)]">
//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         View Case Study
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>

//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         Live Site
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//     </div>
//   </div>
// </div>;

// {
//   /* Payment Platform */
// }
// <div className="project-card group cursor-pointer md:mt-32">
//   <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-8 border border-[var(--border-color)]">
//     <img
//       alt="Payment full stack web application built by Pradeep Sharma"
//       className="w-full h-full object-cover"
//       src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwH2tT53qoevWt9XcnP3uo1A2N5mL3k1-TffQRQ9ydmUCr4q7H4yMRZD-C8Nbp-XwttnTBcK_ohkJiC97FjtNNL-0QMMlWaiuMiJNWNhEOKKuXDEJvFP8mp0PvV29mOi5acWQNBSpjEuBJDmY_PLDabwtKdR2i5fg_DzI039KOQFy0tz0qS97LzWHU64UHVjnOUN44QQax2kqa1zZhm_KpTYLMkn74J54MG8aHU1n5ISYPNuhwpATWLY0h7l5kbz5cttpdsu0c8g"
//     />
//   </div>
//   <div className="space-y-2">
//     <div className="flex items-center gap-3">
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Full Stack
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Razorpay
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Webhooks
//       </span>
//     </div>
//     <h3 className="text-3xl serif-font">Payment Platform</h3>
//     <p className="text-[var(--text-muted)] font-light max-w-md">
//       A full-stack payment platform that simplifies transaction workflows
//       through secure payment processing, webhook integration, and a centralized
//       dashboard.
//     </p>
//     <div className="flex gap-4 pt-8 text-[var(--text-main)]">
//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         View Case Study
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         Live Site
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//     </div>
//   </div>
// </div>;
// {
//   /* Healthcare Platform */
// }
// <div className="project-card group cursor-pointer">
//   <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-8 border border-[var(--border-color)]">
//     <img
//       alt="Healthcare full stack web application built by Pradeep Sharma"
//       className="w-full h-full object-cover"
//       src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgw1afXfrNxf62ITPeXVRrSHWj7aZgUzG7FbdIsb-znGW2-WyRrF3q3mZ780TIxe6MKKMiPqPfW_avtl-K7Hvpy80EHtnnd3Ne9p0jI3Md4mztoeIV1gzPfYhNQ0eAOJWxnMaG68-k9Ft7pDSebN3z-LO8ZmtgDxeI-v2SxIRR9yVrqYM8cRt_a3HpEUTRHEoAnlg4JqBKUODXfH7hNTFCUbWPX1q-bHX2xKZGoYl06d8dcwQvhCIAvo00ezFCnuQQlzf3Gjj8og"
//     />
//   </div>
//   <div className="space-y-2">
//     <div className="flex items-center gap-3">
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Full Stack
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Authentication
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Real-Time
//       </span>
//     </div>
//     <h3 className="text-3xl serif-font">Healthcare Platform</h3>
//     <p className="text-[var(--text-muted)] font-light max-w-md">
//       A modern healthcare platform designed to make personal wellness more
//       accessible through a secure, intuitive, and real-time digital experience
//     </p>
//     <div className="flex gap-4 pt-8 text-[var(--text-main)]">
//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         View Case Study
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         Live Site
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//     </div>
//   </div>
// </div>;
// {
//   /* Financial Dashboard */
// }
// <div className="project-card group cursor-pointer md:mt-32">
//   <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-8 border border-[var(--border-color)]">
//     <img
//       alt="Finance Tracker full stack web application built by Pradeep Sharma"
//       className="w-full h-full object-cover"
//       src="https://lh3.googleusercontent.com/aida-public/AB6AXuChAaw5QRBG3NeZSgDKZ-TDd7mfuVZfoNrOLRFch_7lbIWpfzcs0Lm--D2Y6CiGjB600i0arQBkZXnBhLK-BkLIDsddNNq6OKORoMQBenlvd8eAlXQiZQEh6_xZE7fuKCtXUx75TNkeOb2fJyz51B1ZSZkFxez2sEedEQ_qomCz_WUfiTzvgRS4A7ohf1Oog0hddHjFZ41zagzTM66LQVzVCAYxB1gQ7KZFtW4bwVxv2q3MtDyYX2-8EW7VImBJK-BGW_58wVxnPA"
//     />
//   </div>
//   <div className="space-y-2">
//     <div className="flex items-center gap-3">
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Full Stack
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         Data Visualization
//       </span>
//       <span className="text-[10px] uppercase tracking-[0.1em] font-bold py-1 px-3 bg-[var(--accent-soft)] text-[var(--text-main)]">
//         APIs
//       </span>
//     </div>
//     <h3 className="text-3xl serif-font">Financial Dashboard</h3>
//     <p className="text-[var(--text-muted)] font-light max-w-md">
//       A data-driven financial dashboard that transforms complex financial
//       information into clear, interactive visualizations and actionable
//       insights.
//     </p>
//     <div className="flex gap-4 pt-8 text-[var(--text-main)]">
//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         View Case Study
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//       <a
//         className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold hover:opacity-90 hover:text-[var(--accent-purple)] hover:italic transition-all duration-300"
//         href="#"
//       >
//         Live Site
//         <span className="material-symbols-outlined !text-sm">
//           arrow_outward
//         </span>
//       </a>
//     </div>
//   </div>
// </div>;