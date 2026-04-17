"use client";

import { useEffect, useState } from "react";

interface WeatherBackgroundProps {
  condition: string;
  isDay?: boolean;
}

export function WeatherBackground({ condition, isDay = true }: WeatherBackgroundProps) {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([]);

  useEffect(() => {
    const weatherLower = condition.toLowerCase();
    let count = 0;

    if (weatherLower.includes("rain") || weatherLower.includes("drizzle")) {
      count = 200;
    } else if (weatherLower.includes("snow")) {
      count = 100;
    } else if (weatherLower.includes("cloud")) {
      count = 8;
    }

    if (count > 0) {
      const newParticles = Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 0.4 + Math.random() * 0.6,
        size: 0.5 + Math.random() * 1.5,
      }));
      setParticles(newParticles);
    }
  }, [condition]);

  const weatherLower = condition.toLowerCase();
  const backgroundClass = getBackgroundClass(weatherLower, isDay);

  return (
    <div className={`fixed inset-0 transition-all duration-1000 ${backgroundClass}`}>
      {/* Rain Animation */}
      {(weatherLower.includes("rain") || weatherLower.includes("drizzle")) && (
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute animate-rain"
              style={{
                left: `${particle.left}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
                width: '2px',
                height: '20px',
                background: 'linear-gradient(to bottom, rgba(174, 194, 224, 0.8), rgba(174, 194, 224, 0.2))',
                filter: 'blur(0.5px)',
              }}
            />
          ))}
          {weatherLower.includes("thunder") && <LightningEffect />}
        </div>
      )}

      {/* Snow Animation */}
      {weatherLower.includes("snow") && (
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute animate-snow"
              style={{
                left: `${particle.left}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${4 + particle.duration * 3}s`,
                width: `${particle.size * 6}px`,
                height: `${particle.size * 6}px`,
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.6) 100%)',
                borderRadius: '50%',
                boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
              }}
            />
          ))}
        </div>
      )}

      {/* Clouds Animation */}
      {weatherLower.includes("cloud") && (
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle, i) => (
            <div
              key={particle.id}
              className="absolute animate-cloud"
              style={{
                left: `${particle.left}%`,
                top: `${5 + i * 12}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${30 + particle.duration * 20}s`,
                opacity: 0.3,
              }}
            >
              <svg width="150" height="60" viewBox="0 0 150 60" fill="white" style={{ filter: 'blur(2px)' }}>
                <ellipse cx="35" cy="30" rx="35" ry="25" />
                <ellipse cx="70" cy="25" rx="40" ry="25" />
                <ellipse cx="105" cy="30" rx="35" ry="25" />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* Clear Sky - Day (Sun) */}
      {weatherLower.includes("clear") && isDay && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-12 right-16 w-36 h-36 sm:top-16 sm:right-24 sm:w-44 sm:h-44 md:top-20 md:right-32 md:w-52 md:h-52 lg:top-24 lg:right-40 lg:w-60 lg:h-60">
            {/* Outermost glow - largest */}
            <div className="absolute -inset-16 bg-gradient-radial from-yellow-200/30 via-yellow-300/20 to-transparent rounded-full blur-3xl animate-sun-pulse" />
            
            {/* Middle glow */}
            <div className="absolute -inset-12 bg-gradient-radial from-yellow-300/40 via-yellow-400/25 to-transparent rounded-full blur-2xl animate-sun-pulse" 
                 style={{ animationDelay: '0.3s', animationDuration: '5s' }} />
            
            {/* Inner glow */}
            <div className="absolute -inset-6 bg-gradient-radial from-yellow-400/50 via-orange-300/30 to-transparent rounded-full blur-xl animate-sun-pulse" 
                 style={{ animationDelay: '0.6s', animationDuration: '6s' }} />
            
            {/* Sun core with gradient */}
            <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl" 
                 style={{ 
                   background: 'radial-gradient(circle at 35% 35%, #fef08a 0%, #fde047 25%, #facc15 50%, #f59e0b 75%, #f97316 100%)',
                   boxShadow: '0 0 60px rgba(251, 191, 36, 0.8), 0 0 100px rgba(251, 191, 36, 0.5), 0 0 140px rgba(251, 191, 36, 0.3), inset 0 0 40px rgba(255, 255, 255, 0.3)' 
                 }}>
              {/* Inner highlight for 3D effect */}
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-[15%] left-[20%] w-[40%] h-[40%] bg-white/40 rounded-full blur-2xl" />
              </div>
            </div>
            
            {/* Animated sun rays - 16 rays for fuller coverage */}
            {Array.from({ length: 16 }).map((_, i) => {
              const rotation = i * 22.5;
              const isLongRay = i % 2 === 0;
              return (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 origin-bottom"
                  style={{
                    width: isLongRay ? '3px' : '2px',
                    height: isLongRay ? '120px' : '90px',
                    background: isLongRay 
                      ? 'linear-gradient(to top, rgba(251, 191, 36, 0.7), rgba(251, 191, 36, 0.3), transparent)'
                      : 'linear-gradient(to top, rgba(251, 191, 36, 0.5), rgba(251, 191, 36, 0.2), transparent)',
                    transform: `translate(-50%, -100%) rotate(${rotation}deg)`,
                    animation: 'sun-rays 4s ease-in-out infinite',
                    animationDelay: `${i * 0.08}s`,
                    filter: 'blur(1px)',
                    borderRadius: '50% 50% 0 0',
                  }}
                />
              );
            })}
            
            {/* Rotating shimmer effect */}
            <div className="absolute inset-0 rounded-full animate-spin" style={{ animationDuration: '20s' }}>
              <div className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-white/30 via-transparent to-transparent blur-sm" 
                   style={{ transform: 'translateX(-50%)' }} />
            </div>
          </div>
        </div>
      )}

      {/* Clear Sky - Night (Stars & Moon) */}
      {weatherLower.includes("clear") && !isDay && (
        <div className="absolute inset-0 overflow-hidden">
          {/* Stars */}
          {Array.from({ length: 150 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${1 + Math.random() * 2}px`,
                height: `${1 + Math.random() * 2}px`,
                background: 'white',
                borderRadius: '50%',
                boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)',
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
          {/* Moon */}
          <div className="absolute top-20 right-32 w-28 h-28">
            <div className="absolute inset-0 bg-gray-100 rounded-full shadow-2xl" 
                 style={{ boxShadow: '0 0 60px rgba(255, 255, 255, 0.3)' }} />
            {/* Moon craters */}
            <div className="absolute top-4 right-6 w-4 h-4 bg-gray-300/40 rounded-full" />
            <div className="absolute bottom-8 left-5 w-6 h-6 bg-gray-300/30 rounded-full" />
            <div className="absolute top-12 left-8 w-3 h-3 bg-gray-300/50 rounded-full" />
          </div>
        </div>
      )}

      {/* Fog/Mist */}
      {(weatherLower.includes("fog") || weatherLower.includes("mist") || weatherLower.includes("haze")) && (
        <div className="absolute inset-0 overflow-hidden">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute w-full h-48 bg-white/20 animate-fog"
              style={{
                top: `${10 + i * 20}%`,
                animationDelay: `${i * 3}s`,
                animationDuration: `${20 + i * 5}s`,
                filter: 'blur(40px)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function LightningEffect() {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const triggerLightning = () => {
      setFlash(true);
      setTimeout(() => setFlash(false), 100);
      setTimeout(() => {
        setFlash(true);
        setTimeout(() => setFlash(false), 100);
      }, 200);
    };

    const interval = setInterval(triggerLightning, 3000 + Math.random() * 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 bg-white transition-opacity duration-75 pointer-events-none ${
        flash ? "opacity-40" : "opacity-0"
      }`}
    />
  );
}

function getBackgroundClass(condition: string, isDay: boolean): string {
  // Rain/Thunderstorm
  if (condition.includes("rain") || condition.includes("drizzle")) {
    return isDay 
      ? "bg-gradient-to-br from-slate-400 via-slate-500 to-slate-600"
      : "bg-gradient-to-br from-slate-800 via-slate-900 to-black";
  }
  
  if (condition.includes("thunder")) {
    return "bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900";
  }
  
  // Snow
  if (condition.includes("snow")) {
    return isDay
      ? "bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400"
      : "bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900";
  }
  
  // Clouds
  if (condition.includes("cloud")) {
    return isDay
      ? "bg-gradient-to-br from-blue-300 via-blue-400 to-slate-400"
      : "bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800";
  }
  
  // Fog/Mist
  if (condition.includes("fog") || condition.includes("mist") || condition.includes("haze")) {
    return isDay
      ? "bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500"
      : "bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900";
  }
  
  // Clear
  if (condition.includes("clear")) {
    return isDay
      ? "bg-gradient-to-br from-sky-400 via-blue-400 to-blue-500"
      : "bg-gradient-to-br from-slate-900 via-purple-900 to-black";
  }
  
  // Default
  return isDay
    ? "bg-gradient-to-br from-blue-400 via-blue-300 to-cyan-400"
    : "bg-gradient-to-br from-slate-800 via-purple-900 to-black";
}
