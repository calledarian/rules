'use client';

import React, { useRef, useState, useEffect } from 'react';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

type Rule = {
  id: number;
  title: string;
  videoUrl: string;
};

// ============================================================================
// DATA
// ============================================================================

const rules: Rule[] = [
  { 
    id: 1, 
    title: "Waterfall Scene", 
    videoUrl: "https://res.cloudinary.com/dhsfnozfe/video/upload/v1764409733/VID_20251129_164007_urjkso.mp4" 
  },
  { 
    id: 2, 
    title: "Forest Timelapse", 
    videoUrl: "https://res.cloudinary.com/dhsfnozfe/video/upload/v1764409789/VID_20251129_163947_ytra5e.mp4" 
  },
  { 
    id: 3, 
    title: "City Traffic", 
    videoUrl: "https://res.cloudinary.com/dhsfnozfe/video/upload/v1764409789/VID_20251129_163947_ytra5e.mp4" 
  },
  { 
    id: 4, 
    title: "Mountain Peak", 
    videoUrl: "https://res.cloudinary.com/dhsfnozfe/video/upload/v1764409733/VID_20251129_164007_urjkso.mp4" 
  },
  { 
    id: 5, 
    title: "Ocean Waves", 
    videoUrl: "https://res.cloudinary.com/dhsfnozfe/video/upload/v1764409789/VID_20251129_163947_ytra5e.mp4" 
  },
];

// ============================================================================
// VIDEO PLAYER COMPONENT
// Handles individual video playback with auto-play/pause logic
// ============================================================================

type VideoPlayerProps = {
  src: string;
  isActive: boolean;
  shouldPreload: boolean;
  isMuted: boolean;
  isPaused: boolean;
  onToggleMute: () => void;
  onTogglePause: () => void;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  src, 
  isActive, 
  shouldPreload, 
  isMuted,
  isPaused,
  onToggleMute,
  onTogglePause
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-play when active, pause and reset when inactive
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      // Reset to start and play if not paused
      video.currentTime = 0;
      if (!isPaused) {
        video.play().catch(() => {
          // Autoplay blocked by browser - silent fail
        });
      }
    } else {
      // Pause and reset to start
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive, isPaused]);

  // Handle pause/play toggle
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isActive) return;

    if (isPaused) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay blocked
      });
    }
  }, [isPaused, isActive]);

  // Update muted state
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <div className="absolute inset-0 w-full h-full bg-black">
      <video
        ref={videoRef}
        src={src}
        loop
        muted={isMuted}
        playsInline
        preload={shouldPreload ? "auto" : "metadata"}
        className="w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Control Buttons Container */}
      <div className="absolute bottom-32 right-4 flex flex-col gap-3 pointer-events-auto z-10">
        
        {/* Play/Pause Button */}
        <button
          onClick={onTogglePause}
          className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm 
                     flex items-center justify-center text-white hover:bg-black/70 
                     transition-all duration-200"
          aria-label={isPaused ? "Play" : "Pause"}
        >
          {isPaused ? (
            // Play Icon
            <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            // Pause Icon
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          )}
        </button>

        {/* Mute/Unmute Button */}
        <button
          onClick={onToggleMute}
          className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm 
                     flex items-center justify-center text-white hover:bg-black/70 
                     transition-all duration-200"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            // Muted Icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" 
                    clipRule="evenodd" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
            </svg>
          ) : (
            // Unmuted Icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// RULE CARD COMPONENT
// Full-screen video card with overlay text
// ============================================================================

type RuleCardProps = Rule & {
  isActive: boolean;
  shouldPreload: boolean;
  isMuted: boolean;
  isPaused: boolean;
  onToggleMute: () => void;
  onTogglePause: () => void;
};

const RuleCard: React.FC<RuleCardProps> = ({ 
  id, 
  title, 
  videoUrl, 
  isActive, 
  shouldPreload,
  isMuted,
  isPaused,
  onToggleMute,
  onTogglePause
}) => {
  return (
    <div
      id={`section-${id}`}
      className="relative h-screen w-screen flex-shrink-0 snap-start snap-always"
    >
      {/* Video background */}
      <VideoPlayer 
        src={videoUrl} 
        isActive={isActive} 
        shouldPreload={shouldPreload}
        isMuted={isMuted}
        isPaused={isPaused}
        onToggleMute={onToggleMute}
        onTogglePause={onTogglePause}
      />
      
      {/* Text overlay (non-interactive) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-20 left-0 right-0 px-6 pb-6">
          <h2 className="text-white text-3xl font-bold drop-shadow-2xl mb-2">
            {title}
          </h2>
          <p className="text-white/90 text-sm drop-shadow-lg">
            Rule #{id}
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// Manages scroll state and video preloading
// ============================================================================

const App: React.FC = () => {
  // Refs & State
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSectionId, setActiveSectionId] = useState<number>(rules[0]?.id || 0);
  const [isMuted, setIsMuted] = useState<boolean>(true); // Start muted for autoplay
  const [isPaused, setIsPaused] = useState<boolean>(false); // Start playing

  // -------------------------------------------------------------------------
  // MUTE TOGGLE HANDLER
  // -------------------------------------------------------------------------
  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  // -------------------------------------------------------------------------
  // PAUSE TOGGLE HANDLER
  // -------------------------------------------------------------------------
  const togglePause = () => {
    setIsPaused(prev => !prev);
  };

  // -------------------------------------------------------------------------
  // SCROLL TO SECTION HANDLER
  // Triggered by side navigation buttons
  // -------------------------------------------------------------------------
  const scrollToSection = (id: number) => {
    const targetElement = document.getElementById(`section-${id}`);
    
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      setActiveSectionId(id);
    }
  };

  // -------------------------------------------------------------------------
  // INTERSECTION OBSERVER
  // Detects which video is currently in view (70% threshold)
  // -------------------------------------------------------------------------
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Only trigger when video is 70%+ visible
          if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
            const idMatch = entry.target.id.match(/section-(\d+)/);
            if (idMatch && idMatch[1]) {
              setActiveSectionId(parseInt(idMatch[1]));
            }
          }
        });
      },
      {
        root: container,
        threshold: [0.5, 0.7, 0.9], // Multiple thresholds for smooth detection
      }
    );

    // Observe all video sections
    rules.forEach((rule) => {
      const element = document.getElementById(`section-${rule.id}`);
      if (element) {
        observer.observe(element);
      }
    });

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  // -------------------------------------------------------------------------
  // RENDER
  // -------------------------------------------------------------------------
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* Side Navigation Buttons */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex flex-col space-y-3">
        {rules.map((rule, index) => (
          <button
            key={rule.id}
            onClick={() => scrollToSection(rule.id)}
            className={`
              w-10 h-10 rounded-full flex items-center justify-center
              transition-all duration-300 text-xs font-bold
              ${activeSectionId === rule.id 
                ? 'bg-white text-black shadow-lg scale-110' 
                : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }
            `}
            title={rule.title}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Vertical Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="w-full h-full overflow-y-scroll overflow-x-hidden snap-y snap-mandatory scrollbar-hide"
        style={{ 
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch' // Smooth iOS scrolling
        }}
      >
        {rules.map((rule, index) => {
          // Preload logic: current video + prev/next videos
          const activeIndex = rules.findIndex(r => r.id === activeSectionId);
          const shouldPreload = Math.abs(index - activeIndex) <= 1;
          
          return (
            <RuleCard 
              key={rule.id} 
              id={rule.id} 
              title={rule.title} 
              videoUrl={rule.videoUrl}
              isActive={activeSectionId === rule.id}
              shouldPreload={shouldPreload}
              isMuted={isMuted}
              isPaused={isPaused}
              onToggleMute={toggleMute}
              onTogglePause={togglePause}
            />
          );
        })}
      </div>
    </div>
  );
};

export default App;