"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import MenuBar from "@/components/MenuBar";
import Dock from "@/components/Dock";
import DesktopIcon from "@/components/DesktopIcon";
import TerminalWindow from "@/components/TerminalWindow";
import styles from "./page.module.css";
import BubbleText from "@/components/BubbleText";
import ContactCard from "@/components/Contactcard";
import Gallery from '@/components/Gallery';
import SafariWindow from '@/components/SafariWindow';
import ChatWindow from '@/components/ChatWindow';
import localFont from "next/font/local";
import Portfolio from "@/components/Portfolio";
import ProjectDetails from "@/components/ProjectDetails";
import { projects, type Project } from "@/utils/profile";
import Draggable from 'react-draggable';

const lacquer = localFont({
  src: "../public/fonts/lacquer-latin.woff2",
  weight: "400",
});

const aubrey = localFont({
  src: "../public/fonts/aubrey-latin.woff2",
  weight: "400",
});

export default function Home() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSafariOpen, setIsSafariOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <main className={styles.main}>
      <style>{`
        @keyframes windowFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .window-animate {
          animation: windowFadeIn 0.25s cubic-bezier(0.34, 1.3, 0.64, 1) forwards;
        }
      `}</style>

      <Image
        src="/images/wallpaper.png"
        alt="macOS Wallpaper"
        fill
        className={`${styles.wallpaper} hidden md:block`}
        priority
        onClick={() => setIsPortfolioOpen(true)}
      />
      <div className="hidden md:block">
        <MenuBar
          onOpenPortfolio={() => setIsPortfolioOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
        />
      </div>

      <div className={`${styles.desktopArea} hidden md:flex`}>
        <div className={styles.iconGrid}>
          {projects.map(project => (
            <DraggableIcon key={project.id}>
              <DesktopIcon label={project.shortName ?? project.name} onClick={() => setSelectedProject(project)} />
            </DraggableIcon>
          ))}
          <DraggableIcon>
            <DesktopIcon label="Ansh Resume.pdf" iconPath="/images/pdf.png" href="/files/resume.pdf" />
          </DraggableIcon>
        </div>

        <div className={styles.windowArea} style={{ position: 'relative' }}>
          {/* Welcome Text in background - slightly dims when a window is focused/open */}
          <div className={styles.welcome} style={{
            opacity: (isTerminalOpen || isGalleryOpen || isContactOpen || isSafariOpen || isPortfolioOpen || isChatOpen) ? 0.25 : 1,
            transform: (isTerminalOpen || isGalleryOpen || isContactOpen || isSafariOpen || isPortfolioOpen || isChatOpen) ? 'scale(0.95)' : 'scale(1)',
            transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)'
          }}>
            <BubbleText className={`${aubrey.className} ${styles.welcomeTextSmall}`}>Hey, I&apos;m Ansh! welcome to my</BubbleText>
            <BubbleText className={`${lacquer.className} ${styles.welcomeTextLarge}`}>portfolio</BubbleText>
          </div>

          {/* Floating Terminal Window */}
          {isTerminalOpen && (
            <DraggableWindow zIndex={50}>
              <TerminalWindow onClose={() => setIsTerminalOpen(false)} />
            </DraggableWindow>
          )}

          {/* Floating Gallery Window */}
          {isGalleryOpen && (
            <DraggableWindow zIndex={40}>
              <Gallery onClose={() => setIsGalleryOpen(false)} />
            </DraggableWindow>
          )}

          {/* Floating Contact Window */}
          {isContactOpen && (
            <DraggableWindow zIndex={45}>
              <ContactCard onClose={() => setIsContactOpen(false)} />
            </DraggableWindow>
          )}

          {/* Floating Safari Window */}
          {isSafariOpen && (
            <DraggableWindow zIndex={35}>
              <SafariWindow onClose={() => setIsSafariOpen(false)} onOpenProject={setSelectedProject} />
            </DraggableWindow>
          )}

          {/* Floating Portfolio Window */}
          {isPortfolioOpen && (
            <DraggableWindow zIndex={60}>
              <Portfolio onClose={() => setIsPortfolioOpen(false)} onOpenChat={() => setIsChatOpen(true)} onOpenProject={setSelectedProject} />
            </DraggableWindow>
          )}

        </div>
      </div>

      <div className="hidden md:block">
        <Dock
          onOpenFinder={() => setIsPortfolioOpen((prev) => !prev)}
          onOpenTerminal={() => setIsTerminalOpen((prev) => !prev)}
          onOpenGallery={() => setIsGalleryOpen((prev) => !prev)}
          onOpenContact={() => setIsContactOpen((prev) => !prev)}
          onOpenSafari={() => setIsSafariOpen((prev) => !prev)}
          onOpenChat={() => setIsChatOpen((prev) => !prev)}
          isFinderOpen={isPortfolioOpen}
          isTerminalOpen={isTerminalOpen}
          isGalleryOpen={isGalleryOpen}
          isContactOpen={isContactOpen}
          isSafariOpen={isSafariOpen}
          isChatOpen={isChatOpen}
        />
      </div>

      {/* Mobile only standalone portfolio view */}
      <div className="md:hidden w-full h-[100dvh] absolute inset-0 z-[10000] bg-[#0a0a0f]">
        <Portfolio onOpenChat={() => setIsChatOpen(true)} onOpenProject={setSelectedProject} />
      </div>
      {isChatOpen && (
        <div className="fixed inset-0 z-[10001] bg-black/50 backdrop-blur-sm md:pointer-events-none md:bg-transparent md:backdrop-blur-none">
          <div className="absolute inset-3 flex items-center justify-center md:top-[66px] md:bottom-[156px]">
            <ChatWindow onClose={() => setIsChatOpen(false)} />
          </div>
        </div>
      )}
      {selectedProject && (
        <ProjectDetails project={selectedProject} onSelect={setSelectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </main>
  );
}

const DraggableIcon = ({ children }: { children: React.ReactNode }) => {
  const nodeRef = useRef(null);
  const start = useRef({ x: 0, y: 0 });
  const dragged = useRef(false);
  return (
    <Draggable
      nodeRef={nodeRef}
      allowMobileScroll
      onStart={(_, { x, y }) => {
        start.current = { x, y };
        dragged.current = false;
      }}
      onDrag={(_, { x, y }) => {
        if (Math.hypot(x - start.current.x, y - start.current.y) > 5) dragged.current = true;
      }}
    >
      <div ref={nodeRef} onClickCapture={event => {
        if (dragged.current && event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}>
        {children}
      </div>
    </Draggable>
  );
};

const DraggableWindow = ({ children, zIndex, width }: { children: React.ReactNode, zIndex: number, width?: string }) => {
  const nodeRef = useRef(null);
  return (
    <Draggable nodeRef={nodeRef} handle=".window-handle">
      <div ref={nodeRef} style={{ position: 'absolute', zIndex, width }}>
        <div className="window-animate">
          {children}
        </div>
      </div>
    </Draggable>
  );
};
