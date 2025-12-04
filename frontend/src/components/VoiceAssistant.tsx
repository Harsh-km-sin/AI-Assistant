import { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';


interface VoiceAssistantProps {
  isListening: boolean;
  isSpeaking: boolean;
  isConnected: boolean;
  onToggle: () => void;
  statusText: string;
}



export function VoiceAssistant({ isListening, isSpeaking, onToggle, statusText }: VoiceAssistantProps) {
  const [ripples, setRipples] = useState<number[]>([]);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const lastClickTimeRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize position on mount and handle window resize
  useEffect(() => {
    const updatePosition = () => {
      // Position 40px from right and 40px from bottom to ensure full visibility
      setPosition({
        x: window.innerWidth - 200,
        y: window.innerHeight - 200
      });
      setIsInitialized(true);
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  const handleClick = () => {
    if (isDragging) return; // Don't trigger click if dragging

    // Create ripple effect
    const rippleId = Date.now();
    setRipples(prev => [...prev, rippleId]);
    setTimeout(() => {
      setRipples(prev => prev.filter(id => id !== rippleId));
    }, 1500);

    // Debounce click using ref to persist across re-renders
    // But allow interruption if AI is speaking (allow rapid clicks to interrupt)
    const now = Date.now();
    const timeSinceLastClick = now - lastClickTimeRef.current;

    if (isDragging) return;

    // Skip debounce if user is trying to interrupt (isSpeaking and click within 1s)
    if (isSpeaking) {
      lastClickTimeRef.current = now;
      onToggle(); // Allow interrupt immediately
      return;
    }

    // Normal debounce for non-speaking state
    if (timeSinceLastClick < 1000) return;

    lastClickTimeRef.current = now;

    onToggle();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left mouse button
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const newX = Math.max(0, Math.min(window.innerWidth - 120, e.clientX - dragOffset.x));
    const newY = Math.max(0, Math.min(window.innerHeight - 120, e.clientY - dragOffset.y));

    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  return (
    <div
      ref={containerRef}
      className="fixed flex flex-col items-center gap-3 z-[9999]"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: isDragging ? 'grabbing' : 'grab',
        visibility: isInitialized ? 'visible' : 'hidden',
        display: 'none',
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Voice Button Container */}
      <div className="relative">
        {/* Smooth Click Ripple - Active on click */}
        {ripples.map((rippleId) => (
          <div
            key={rippleId}
            className="absolute -inset-12 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(14, 165, 186, 0.25) 0%, rgba(14, 165, 186, 0.12) 40%, transparent 70%)',
              animation: 'smoothRipple 2s ease-out forwards',
            }}
          />
        ))}

        {/* Calm Active Glow - Active when listening/speaking */}
        {(isListening || isSpeaking) && (
          <div
            className="absolute -inset-6 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(14, 165, 186, 0.2) 0%, rgba(14, 165, 186, 0.1) 50%, transparent 100%)',
              animation: 'calmPulse 4s ease-in-out infinite',
            }}
          />
        )}

        {/* Main Voice Button */}
        <Button
          onClick={handleClick}
          size="icon"
          className="relative w-16 h-16 rounded-full shadow-2xl transition-all duration-500 overflow-visible p-0 hover:scale-110"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 1) 0%, rgba(59, 130, 197, 0.2) 50%, rgba(14, 165, 186, 0.25) 100%)',
            border: '2px solid rgba(14, 165, 186, 0.7)',
            filter: (isListening || isSpeaking) ? 'drop-shadow(0 0 20px rgba(14, 165, 186, 0.5))' : 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))',
            boxShadow: '0 0 20px rgba(14, 165, 186, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.6)',
          }}
        >
          {/* Single Subtle Glow Ring */}
          <div
            className="absolute -inset-2 rounded-full pointer-events-none"
            style={{
              border: '1px solid rgba(14, 165, 186, 0.4)',
              animation: 'subtleGlow 3s ease-in-out infinite',
            }}
          />

          {/* Steady Rotation Effect - Only when active */}
          {(isListening || isSpeaking) && (
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, rgba(14, 165, 186, 0.3) 45deg, transparent 90deg)',
                animation: 'steadyRotation 6s linear infinite',
                mixBlendMode: 'screen',
              }}
            />
          )}

          {/* Energy Orb Layer - Gentle flowing effect */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-50 overflow-hidden"
            style={{
              background: 'radial-gradient(ellipse 110% 90% at 40% 40%, rgba(96, 165, 200, 0.4) 0%, transparent 60%)',
              animation: 'gentleFlow 10s ease-in-out infinite',
            }}
          />

          {/* Atmospheric Highlight */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none opacity-70 overflow-hidden"
            style={{
              background: 'radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0) 50%)',
              animation: 'gentleShift 8s ease-in-out infinite',
            }}
          />

          {/* Active State Calm Enhancement - Stronger when speaking */}
          {(isListening || isSpeaking) && (
            <div
              className="absolute inset-0 rounded-full pointer-events-none overflow-hidden"
              style={{
                background: isSpeaking
                  ? 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(14, 165, 186, 0.3) 0%, transparent 70%)',
                animation: isSpeaking ? 'speakingPulse 1.5s ease-in-out infinite' : 'calmPulse 3s ease-in-out infinite',
              }}
            />
          )}
        </Button>
      </div>

      {/* Liquid Wave Status Indicator */}
      {(isListening || isSpeaking) && (
        <div className="flex items-center justify-center gap-1">
          {[0, 0.15, 0.3, 0.45, 0.6].map((delay, index) => (
            <span
              key={index}
              className={`w-1 rounded-full ${isSpeaking ? 'bg-gradient-to-t from-cyan-400 to-blue-500' : 'bg-gradient-to-t from-blue-400 to-cyan-500'}`}
              style={{
                height: index === 2 ? '16px' : index === 1 || index === 3 ? '12px' : '8px',
                animation: 'liquidWave 1.2s ease-in-out infinite',
                animationDelay: `${delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Stylish Voice Label - Always Visible with Glow */}
      <div
        className="relative px-4 py-2 rounded-full backdrop-blur-md pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(240, 249, 255, 0.9) 100%)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          boxShadow: '0 0 20px rgba(59, 130, 246, 0.25), 0 4px 12px rgba(0, 0, 0, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.8)',
          animation: 'textGlowPulse 3s ease-in-out infinite',
        }}
      >
        {/* Outer glow ring synchronized with text */}
        <div
          className="absolute -inset-1 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
            animation: 'textRingPulse 3s ease-in-out infinite',
            filter: 'blur(8px)',
          }}
        />

        {/* Subtle wave effect behind text */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none overflow-hidden opacity-30"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.3) 50%, transparent 100%)',
            animation: 'textWaveSweep 4s ease-in-out infinite',
          }}
        />

        <p
          className="relative whitespace-nowrap pointer-events-none"
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: '11px',
            fontWeight: '600',
            letterSpacing: '0.5px',
            backgroundImage: isListening || isSpeaking
              ? 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)'
              : 'linear-gradient(135deg, #475569 0%, #64748b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
            filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.3))',
            animation: 'textFadeScale 3s ease-in-out infinite',
          }}
        >
          {statusText}
        </p>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes smoothRipple {
          0% {
            transform: scale(0.5);
            opacity: 0.6;
          }
          100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        @keyframes calmPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.25;
          }
        }

        @keyframes subtleGlow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.6;
          }
        }

        @keyframes steadyRotation {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes gentleFlow {
          0% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(3%, -2%) scale(1.05);
          }
          100% {
            transform: translate(0, 0) scale(1);
          }
        }

        @keyframes gentleShift {
          0% {
            transform: translate(0, 0);
            opacity: 0.7;
          }
          50% {
            transform: translate(-3%, 3%);
            opacity: 0.85;
          }
          100% {
            transform: translate(0, 0);
            opacity: 0.7;
          }
        }

        @keyframes liquidWave {
          0%, 100% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(1.5);
          }
        }

        @keyframes textGlowPulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.85;
          }
        }

        @keyframes textRingPulse {
          0% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.08);
            opacity: 0.35;
          }
          100% {
            transform: scale(1);
            opacity: 0.2;
          }
        }

        @keyframes textWaveSweep {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 100% 0%;
          }
        }

        @keyframes textFadeScale {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.03);
            opacity: 0.9;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes speakingPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  );
}