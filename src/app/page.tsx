"use client";

import { useState, useEffect } from "react";
import { useAudio } from "./components/AudioProvider";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {BookOpen,  Info,Trophy,Gamepad2, Users, MessageCircle, Settings} from "lucide-react";
import { ThanksgivingButton } from "../app/components/button/thanksgivingButton";
  import '../app/animations/interface.css';
  import { FloatingBalloons } from "../app/components/Thanksgiving/floatingBalloons";
  import { BoulevardBackground } from "../app/components/button/boulevardHouses";
 import { HalloweenButton } from "../app/components/button/HalloweenButton";
import { AutumnLeaves } from "../app/components/button/movingLeaves"; 
import { NeonButton } from "../app/components/button/neonButton";
import { ChristmasButton } from "../app/components/button/christmasButton";
import { NewYearButton } from "../app/components/button/newYearButton";
import { LunarNewYearButton } from "../app/components/button/lunarNewYearButton";

import { Lobster } from "next/font/google";
import { Eater } from "next/font/google";
import { Mountains_of_Christmas } from "next/font/google";
// Optional nice autumn font (add this with your other fonts)
import { Creepster } from "next/font/google"; // or use "Lobster" / "Eater" if you prefer



// Better option – a warm serif feel:
import { Cinzel } from "next/font/google";


import { Orbitron } from "next/font/google";

import { Liu_Jian_Mao_Cao } from "next/font/google";

const maShanZheng = Liu_Jian_Mao_Cao ({
  subsets: ["latin"],
  weight: "400",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});


const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const christmasFont = Mountains_of_Christmas({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const eater = Eater({
  subsets: ["latin"],
  weight: "400",
});

const lobster = Lobster({
  subsets: ["latin"],
  weight: "400",
});
  
  


export default function Home() {
 const { playMusic } = useAudio();



  

  const router = useRouter();
  const [activePopup, setActivePopup] = useState<string | null>(null);
  const [neonPhase, setNeonPhase] =
  useState<"purple" | "green" | "yellow">("yellow");

  const openPopup = (name: string) => setActivePopup(name);
  const closePopup = () => setActivePopup(null);
const [showChinese, setShowChinese] = useState(false);

useEffect(() => {
  const interval = setInterval(() => {
    setShowChinese(prev => !prev);
  }, 2000);

  return () => clearInterval(interval);
}, []);

  

  const {
  musicVolume,
  setMusicVolume,
} = useAudio();

// Halloween ends  after Oct 31
const today = new Date();

const halloweenStart = new Date("2027-10-01T00:00:00");
const halloweenEnd = new Date("2027-11-01T00:00:00");

const HalloweenTheme =
  today >= halloweenStart && today < halloweenEnd;

  // Lunar New Year 2027 – Year of the Fire Goat
// Starts Feb 6, runs through Lantern Festival (Feb 20)
const lunarNewYearStart = new Date("2027-12-16T00:00:00");
const lunarNewYearEnd = new Date("2027-02-21T00:00:00");

const LunarNewYearTheme =
  today >= lunarNewYearStart && today < lunarNewYearEnd;

// New Year – Jan 1 → Jan 10
const newYearStart = new Date("2027-01-01T00:00:00");
const newYearEnd = new Date("2027-01-11T00:00:00"); // ends after the 10th

const NewYearTheme =
  today >= newYearStart && today < newYearEnd;

  // Christmas starts on 1st and ends on the 30th 

  const christmasStart = new Date("2026-12-01T00:00:00");
const christmasEnd = new Date("2026-12-31T00:00:00");

const ChristmasTheme =
  today >= christmasStart && today < christmasEnd;


  // Thanksgiving – whole of November
const thanksgivingStart = new Date("2026-11-01T00:00:00");
const thanksgivingEnd = new Date("2026-12-01T00:00:00");

const ThanksgivingTheme =
  today >= thanksgivingStart && today < thanksgivingEnd;

  // World Cup theme ends after July 20, 2026


const worldCupEnd = new Date("2026-07-20T23:59:59");
const blvdEnd = new Date("2026-09-30T23:59:59");

const isWorldCupTheme = today <= worldCupEnd;

useEffect(() => {
  if (HalloweenTheme) {
    playMusic("/audio/wordigonHalloween.mp3");
  } else if (ThanksgivingTheme) {
    playMusic("/audio/wordigonThanksgiving.mp3");
  } else if (ChristmasTheme) {
    playMusic("/audio/wordigonChristmas.mp3");
  } else if (NewYearTheme) {
    playMusic("/audio/wordigonNewYear.mp3"); // add this track when you have it
    } else if (LunarNewYearTheme) {
  playMusic("/audio/wordigonLunarNewYear.mp3");

  } else {
    playMusic("/audio/wordigonmenu.mp3");
  }
}, [HalloweenTheme, ThanksgivingTheme, ChristmasTheme, NewYearTheme, LunarNewYearTheme, playMusic]);

const BlvdTheme =
  !isWorldCupTheme &&
  !HalloweenTheme &&
  !ThanksgivingTheme &&
  !ChristmasTheme &&
  !NewYearTheme &&
  !LunarNewYearTheme &&
  today <= blvdEnd;

  useEffect(() => {
  if (!BlvdTheme) return;

  const interval = setInterval(() => {
    setNeonPhase((prev) =>
      prev === "purple" ? "green" : "purple" 
    );
  }, 900);

  return () => clearInterval(interval);
}, [BlvdTheme]);

  return (
  <div
className={`relative min-h-screen overflow-hidden ${
  isWorldCupTheme
    ? "soccer-pitch-bg"
    : HalloweenTheme
    
    ? "bg-[#08030b]"
    : LunarNewYearTheme
? "bg-[#1a0505]"   
    : ThanksgivingTheme
    ? "bg-[#1a0f08]"
    : ChristmasTheme
    ? "bg-[#07140d]"
    : NewYearTheme
    ? "bg-[#050510]"          // deep midnight blue/black
    : BlvdTheme
    ? "bg-[#030306]"
    : "bg-black"
}`}
>

{LunarNewYearTheme && (
  <>
    {/* Ambient red/gold glows */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-red-700/25 blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-amber-500/20 blur-[140px]" />
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full bg-yellow-400/10 blur-[110px]" />
      <div className="absolute left-0 right-0 bottom-[15%] h-[2px] bg-gradient-to-r from-transparent via-amber-400/35 to-transparent blur-[3px]" />
    </div>

    {/* Hanging lanterns (SVG) */}
    {[12, 28, 48, 68, 85].map((left, i) => (
      <motion.div
        key={`lantern-${i}`}
        className="absolute top-0 pointer-events-none"
        style={{ left: `${left}%` }}
        animate={{ rotate: [-4, 4, -4] }}
        transition={{
          duration: 3 + i * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg width="36" height="70" viewBox="0 0 36 70" className="origin-top">
          {/* String */}
          <line x1="18" y1="0" x2="18" y2="12" stroke="#fbbf24" strokeWidth="1.5" />
          {/* Cap */}
          <rect x="10" y="12" width="16" height="5" rx="1" fill="#fbbf24" />
          {/* Body */}
          <ellipse cx="18" cy="38" rx="14" ry="20" fill="#dc2626" />
          <ellipse cx="18" cy="38" rx="10" ry="16" fill="#ef4444" opacity="0.5" />
          {/* Gold lines */}
          <line x1="8" y1="30" x2="28" y2="30" stroke="#fbbf24" strokeWidth="1.2" opacity="0.8" />
          <line x1="8" y1="40" x2="28" y2="40" stroke="#fbbf24" strokeWidth="1.2" opacity="0.8" />
          {/* Bottom tassel */}
          <rect x="15" y="56" width="6" height="4" fill="#fbbf24" />
          <line x1="18" y1="60" x2="18" y2="70" stroke="#fbbf24" strokeWidth="1.5" />
        </svg>
      </motion.div>
    ))}

    {/* Falling gold coins / petals (SVG) */}
    {Array.from({ length: 24 }).map((_, i) => {
      const isCoin = i % 2 === 0;
      return (
        <motion.div
          key={`petal-${i}`}
          className="absolute pointer-events-none"
          style={{
            left: `${(i * 43) % 100}%`,
            top: `-${(i * 15) % 25}%`,
          }}
          animate={{
            y: ["0vh", "115vh"],
            x: [0, (i % 2 === 0 ? 1 : -1) * (20 + (i % 30))],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8 + (i % 7),
            repeat: Infinity,
            delay: (i % 10) * 0.4,
            ease: "linear",
          }}
        >
          {isCoin ? (
            <svg width="14" height="14" viewBox="0 0 14 14">
              <circle cx="7" cy="7" r="6" fill="#fbbf24" opacity="0.85" />
              <circle cx="7" cy="7" r="3.5" fill="none" stroke="#b45309" strokeWidth="1.2" />
            </svg>
          ) : (
            <svg width="10" height="12" viewBox="0 0 10 12">
              <path d="M5 0 Q8 4 5 12 Q2 4 5 0" fill="#f87171" opacity="0.75" />
            </svg>
          )}
        </motion.div>
      );
    })}
  </>
)}



{NewYearTheme && (
  <>
    {/* Ambient glows */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-amber-400/15 blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-fuchsia-600/15 blur-[140px]" />
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-cyan-400/10 blur-[120px]" />
      <div className="absolute left-0 right-0 bottom-[15%] h-[2px] bg-gradient-to-r from-transparent via-amber-300/30 to-transparent blur-[3px]" />
    </div>

    {/* Falling SVG confetti */}
    {Array.from({ length: 36 }).map((_, i) => {
      const isDiamond = i % 3 === 0;
      const colors = ["#fbbf24", "#f472b6", "#22d3ee", "#a78bfa", "#f87171"];
      const color = colors[i % colors.length];
      const size = 6 + (i % 8);

      return (
        <motion.div
          key={`confetti-${i}`}
          className="absolute pointer-events-none"
          style={{
            left: `${(i * 41) % 100}%`,
            top: `-${(i * 17) % 30}%`,
          }}
          animate={{
            y: ["0vh", "120vh"],
            x: [0, (i % 2 === 0 ? 1 : -1) * (25 + (i % 35))],
            rotate: [0, 360],
          }}
          transition={{
            duration: 7 + (i % 9),
            repeat: Infinity,
            delay: (i % 12) * 0.35,
            ease: "linear",
          }}
        >
          {isDiamond ? (
            <svg width={size} height={size} viewBox="0 0 10 10">
              <path d="M5 0 L10 5 L5 10 L0 5 Z" fill={color} opacity={0.85} />
            </svg>
          ) : (
            <svg width={size * 1.4} height={size * 0.7} viewBox="0 0 14 7">
              <rect x="0" y="0" width="14" height="7" rx="1" fill={color} opacity={0.8} />
            </svg>
          )}
        </motion.div>
      );
    })}

    {/* SPLASHED FIREWORKS — particles fly outward */}
    {[
      { x: "15%", y: "20%", delay: 0, color: "#fbbf24" },
      { x: "75%", y: "16%", delay: 2.2, color: "#f472b6" },
      { x: "45%", y: "26%", delay: 4.4, color: "#22d3ee" },
      { x: "28%", y: "36%", delay: 6.6, color: "#a78bfa" },
      { x: "82%", y: "30%", delay: 8.8, color: "#f87171" },
      { x: "55%", y: "18%", delay: 11.0, color: "#fbbf24" },
    ].map((fw, fwIdx) => (
      <div
        key={`firework-${fwIdx}`}
        className="absolute pointer-events-none"
        style={{ left: fw.x, top: fw.y }}
      >
        {/* Burst particles (splash outward) */}
        {Array.from({ length: 16 }).map((_, p) => {
          const angle = (p * 22.5 * Math.PI) / 180;
          const distance = 70 + (p % 4) * 18; // varied splash distance
          const endX = Math.cos(angle) * distance;
          const endY = Math.sin(angle) * distance;

          return (
            <motion.div
              key={`p-${p}`}
              className="absolute"
              style={{ left: 0, top: 0 }}
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: [0, endX * 0.4, endX],
                y: [0, endY * 0.4, endY + 20], // slight gravity drop at end
                scale: [0, 1.2, 0.3],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: fw.delay,
                repeatDelay: 5.5,
                ease: "easeOut",
              }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" className="-translate-x-1/2 -translate-y-1/2">
                <circle cx="5" cy="5" r="3.5" fill={fw.color} />
              </svg>
            </motion.div>
          );
        })}

        {/* Secondary smaller sparks (extra splash) */}
        {Array.from({ length: 10 }).map((_, p) => {
          const angle = ((p * 36 + 12) * Math.PI) / 180;
          const distance = 40 + (p % 3) * 22;
          const endX = Math.cos(angle) * distance;
          const endY = Math.sin(angle) * distance;

          return (
            <motion.div
              key={`s-${p}`}
              className="absolute"
              style={{ left: 0, top: 0 }}
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: [0, endX],
                y: [0, endY + 15],
                scale: [0, 1, 0],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 1.3,
                repeat: Infinity,
                delay: fw.delay + 0.15,
                repeatDelay: 5.5,
                ease: "easeOut",
              }}
            >
              <svg width="6" height="6" viewBox="0 0 6 6" className="-translate-x-1/2 -translate-y-1/2">
                <circle cx="3" cy="3" r="2.2" fill={fw.color} opacity={0.85} />
              </svg>
            </motion.div>
          );
        })}

        {/* Bright core flash */}
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.8, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            delay: fw.delay,
            repeatDelay: 5.5,
            ease: "easeOut",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" fill={fw.color} opacity={0.9} />
            <circle cx="12" cy="12" r="4" fill="#fff" opacity={0.8} />
          </svg>
        </motion.div>
      </div>
    ))}

    {/* Soft rising sparks from bottom */}
    {Array.from({ length: 16 }).map((_, i) => (
      <motion.div
        key={`spark-${i}`}
        className="absolute pointer-events-none"
        style={{
          left: `${10 + (i * 53) % 80}%`,
          bottom: "6%",
        }}
        animate={{
          y: [0, -200 - (i % 5) * 50],
          opacity: [0, 0.85, 0],
          scale: [0.3, 1, 0.2],
        }}
        transition={{
          duration: 3.2 + (i % 4),
          repeat: Infinity,
          delay: (i % 8) * 0.55,
          ease: "easeOut",
        }}
      >
        <svg width="7" height="7" viewBox="0 0 7 7">
          <circle
            cx="3.5"
            cy="3.5"
            r="2.8"
            fill={["#fbbf24", "#22d3ee", "#f472b6"][i % 3]}
          />
        </svg>
      </motion.div>
    ))}
  </>
)}
  {ThanksgivingTheme && (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {/* Warm orange glow */}
    <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-orange-700/20 blur-[140px]" />
    
    {/* Amber / gold glow */}
    <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-amber-600/20 blur-[140px]" />
    
    {/* Soft red harvest glow */}
    <div className="absolute top-[10%] right-[15%] w-[300px] h-[300px] rounded-full bg-red-800/15 blur-[100px]" />

    {/* Horizontal harvest line */}
    <div className="absolute left-0 right-0 bottom-[16%] h-[2px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent blur-[3px]" />
  </div>
)}

{ThanksgivingTheme && (
  <>
    {/* Warm glows (keep these) */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-orange-700/20 blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-amber-600/20 blur-[140px]" />
      <div className="absolute top-[10%] right-[15%] w-[300px] h-[300px] rounded-full bg-red-800/15 blur-[100px]" />
      <div className="absolute left-0 right-0 bottom-[16%] h-[2px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent blur-[3px]" />
    </div>

   {/* More leaves + stronger rightward wind */}
<AutumnLeaves count={50} driftStrength={1.6} />
  </>
)}

{/* Floating Thanksgiving elements */}

{ThanksgivingTheme && (
  <>
    {/* ... your glows ... */}

    <AutumnLeaves count={50} driftStrength={1.6} />

    {/* Custom SVG balloons */}
    <FloatingBalloons count={14} floatHeight={120} />
  </>
)}



{ThanksgivingTheme && (
  <>
    <motion.div
      className="absolute top-[11%] left-[7%] text-5xl pointer-events-none select-none"
      animate={{ y: [0, -12, 0], rotate: [-6, 6, -6] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
    >
      🦃
    </motion.div>

    <motion.div
      className="absolute top-[16%] right-[8%] text-4xl pointer-events-none select-none"
      animate={{ y: [0, 10, 0], rotate: [5, -5, 5] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
    >
      🍂
    </motion.div>

    <motion.div
      className="absolute bottom-[22%] left-[10%] text-4xl pointer-events-none select-none"
      animate={{ opacity: [0.5, 1, 0.5], y: [0, -8, 0] }}
      transition={{ duration: 3.2, repeat: Infinity }}
    >
      🌽
    </motion.div>

    <motion.div
      className="absolute top-[28%] left-[75%] text-3xl pointer-events-none select-none"
      animate={{ rotate: [0, 15, -15, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      🍁
    </motion.div>
  </>
)}

  {BlvdTheme && <BoulevardBackground />}

  {ChristmasTheme && (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">

    {/* Red Christmas glow */}
    <div
      className="
        absolute
        -top-40
        -left-40
        w-[500px]
        h-[500px]
        rounded-full
        bg-red-700/15
        blur-[140px]
      "
    />

    {/* Green Christmas glow */}
    <div
      className="
        absolute
        -bottom-40
        -right-40
        w-[500px]
        h-[500px]
        rounded-full
        bg-green-700/20
        blur-[140px]
      "
    />

    {/* Cold snowy glow */}
    <div
      className="
        absolute
        top-[5%]
        left-1/2
        -translate-x-1/2
        w-[400px]
        h-[400px]
        rounded-full
        bg-white/10
        blur-[120px]
      "
    />

    {/* Snowy horizon */}
    <div
      className="
        absolute
        left-0
        right-0
        bottom-[15%]
        h-[3px]
        bg-gradient-to-r
        from-transparent
        via-white/20
        to-transparent
        blur-[3px]
      "
    />

  </div>
)}



  {HalloweenTheme && (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">

    {/* Purple Halloween glow */}
    <div
      className="
        absolute
        -top-40
        -left-40
        w-[500px]
        h-[500px]
        rounded-full
        bg-purple-900/25
        blur-[140px]
      "
    />

    {/* Orange Halloween glow */}
    <div
      className="
        absolute
        -bottom-40
        -right-40
        w-[500px]
        h-[500px]
        rounded-full
        bg-orange-600/20
        blur-[140px]
      "
    />

    {/* Center moon-like glow */}
    <div
      className="
        absolute
        top-[8%]
        left-1/2
        -translate-x-1/2
        w-[280px]
        h-[280px]
        rounded-full
        bg-orange-400/10
 8       blur-[90px]
      "
    />

    {/* Halloween ambient line */}
    <div
      className="
        absolute
        left-0
        right-0
        bottom-[18%]
        h-[2px]
        bg-gradient-to-r
        from-transparent
        via-orange-500/25
        to-transparent
        blur-[3px]
      "
    />

  </div>
)}


{HalloweenTheme && (
  <>
    <motion.div
      className="absolute top-[12%] left-[8%] text-5xl pointer-events-none select-none"
      animate={{
        y: [0, -10, 0],
        rotate: [-5, 5, -5],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      🎃
    </motion.div>

    <motion.div
      className="absolute top-[18%] right-[9%] text-4xl pointer-events-none select-none"
      animate={{
        y: [0, 12, 0],
        rotate: [5, -5, 5],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      👻
    </motion.div>

    <motion.div
      className="absolute bottom-[20%] left-[12%] text-3xl pointer-events-none select-none"
      animate={{
        opacity: [0.4, 1, 0.4],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
      }}
    >
      🕸️
    </motion.div>
  </>
)}

{BlvdTheme && (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">

    {/* Purple street glow */}
    <div
      className="
        absolute
        top-[15%]
        left-[10%]
        w-[320px]
        h-[320px]
        rounded-full
        bg-purple-700/10
        blur-[120px]
      "
    />

    {/* Green street glow */}
    <div
      className="
        absolute
        bottom-[10%]
        right-[10%]
        w-[320px]
        h-[320px]
        rounded-full
        bg-green-500/10
        blur-[120px]
8      "
    />

  

  </div>
)}

{/* Christmas Snowy Background */}
{ChristmasTheme && (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">

    {/* ❄️ Falling snow */}
    {Array.from({ length: 60 }).map((_, i) => (
      <motion.div
        key={`snow-${i}`}
        className="absolute text-white select-none"
        style={{
          left: `${(i * 37) % 100}%`,
          top: `-${(i * 17) % 30}%`,
          fontSize: `${8 + (i % 12)}px`,
          opacity: 0.4 + (i % 5) * 0.1,
        }}
        animate={{
          y: ["0vh", "115vh"],
          x: [0, (i % 2 === 0 ? 1 : -1) * (20 + (i % 40))],
          rotate: [0, 360],
        }}
        transition={{
          duration: 7 + (i % 9),
          repeat: Infinity,
          delay: (i % 12) * 0.7,
          ease: "linear",
        }}
      >
        ❄
      </motion.div>
    ))}

    {/* 🧦 Hanging stockings */}
    <div className="absolute top-0 left-0 right-0 flex justify-around px-8">

      <motion.div
        className="text-5xl origin-top"
        animate={{ rotate: [-3, 3, -3] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🧦
      </motion.div>

      <motion.div
        className="text-5xl origin-top"
        animate={{ rotate: [3, -3, 3] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🧦
      </motion.div>

      <motion.div
        className="text-5xl origin-top"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{
          duration: 2.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🧦
      </motion.div>

    </div>

  </div>
)}


      {/* Soccer Ball Background Pattern */}
    {/* Puzzlevard ambient neon background */}
{BlvdTheme && (
  <>
    {/* Very subtle purple glow */}
    <div
      className="
        absolute
        -top-40
        -left-40
        w-[500px]
        h-[500px]
        rounded-full
        bg-purple-900/10
        blur-[140px]
        pointer-events-none
      "
    />

    {/* Very subtle green glow */}
    <div
      className="
        absolute
        -bottom-40
        -right-40
        w-[500px]
        h-[500px]
        rounded-full
        bg-green-900/10
        blur-[140px]
        pointer-events-none
      "
    />

    {/* Dim boulevard light strip */}
    <div
      className="
        absolute
        left-1/2
        top-0
        -translate-x-1/2
        w-[2px]
        h-full
        bg-gradient-to-b
        from-transparent
        via-fuchsia-900/20
        to-transparent
        blur-[2px]
        pointer-events-none
      "
    />

    {/* Horizontal street glow */}
    <div
      className="
        absolute
        left-0
        right-0
        bottom-[18%]
        h-[2px]
        bg-gradient-to-r
        from-transparent
        via-red-900/25
        to-transparent
        blur-[3px]
        pointer-events-none
      "
    />
  </>
)}



      {/* Version Badge */}
      <span className="absolute top-5 left-5 text-white/60 text-xs font-semibold">v 1.2.0</span>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen p-6">
        
        {/* Title with Soccer Theme */}
  <motion.div
  initial={{ scale: 0.8, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.6 }}
  className="relative text-center mb-8"
>
  {HalloweenTheme ? (
  /* HALLOWEEN TITLE */
  <div className="mb-4 relative">

    <motion.h1
      className={`${eater.className} text-5xl md:text-6xl font-normal tracking-wide`}
      animate={{
        textShadow: [
          "0 0 5px rgba(249,115,22,0.5), 0 0 12px rgba(168,85,247,0.3)",
          "0 0 12px rgba(249,115,22,0.9), 0 0 28px rgba(168,85,247,0.7)",
          "0 0 5px rgba(249,115,22,0.5), 0 0 12px rgba(168,85,247,0.3)",
        ],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <span className="text-orange-400">Word</span>
      <span className="text-purple-400">igon</span>
    </motion.h1>

    {/* Witchy Halloween label */}
    <motion.div
      initial={{ opacity: 0, x: 10, y: 5 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`
        ${eater.className}
        absolute
        right-[-28px]
        top-[-28px]
        rotate-[-8deg]
        text-2xl
        md:text-3xl
        text-red-400
        pointer-events-none
        select-none
        whitespace-nowrap
      `}
      style={{
        textShadow: `
          0 0 5px rgb(255, 34, 0),
          0 0 12px rgba(176, 2, 239, 0.7),
          0 0 24px rgb(253, 0, 0)
        `,
      }}
    >
      Halloween
    </motion.div>

    <p
      className={`
        ${eater.className}
        mt-5
        text-orange-300/70
        text-sm
        tracking-[0.25em]
        uppercase
      `}
    >
      The Ultimate Word Puzzle Game
    </p>

  </div>

  ) : ChristmasTheme ? (
  /* CHRISTMAS TITLE */
  <div className="mb-4 relative">

    <motion.h1
      className={`${christmasFont.className} text-5xl md:text-6xl font-bold tracking-wide`}
      animate={{
        textShadow: [
          "0 0 6px rgba(239,68,68,0.5), 0 0 14px rgba(34,197,94,0.35)",
          "0 0 14px rgba(239,68,68,0.9), 0 0 32px rgba(34,197,94,0.6)",
          "0 0 6px rgba(239,68,68,0.5), 0 0 14px rgba(34,197,94,0.35)",
        ],
      }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <span className="text-red-400">Word</span>
      <span className="text-green-400">igon</span>
    </motion.h1>

    {/* Christmas event label */}
    <motion.div
      initial={{ opacity: 0, x: 10, y: 5 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`
        ${christmasFont.className}
        absolute
        right-[-30px]
        top-[-28px]
        rotate-[-8deg]
        text-2xl
        md:text-3xl
        text-red-400
        pointer-events-none
        select-none
        whitespace-nowrap
      `}
      style={{
        textShadow: `
          0 0 6px rgba(239,68,68,0.9),
          0 0 14px rgba(34,197,94,0.7),
          0 0 24px rgba(239,68,68,0.6)
        `,
      }}
    >
      Christmas
    </motion.div>

    <p
      className={`
        ${christmasFont.className}
        mt-5
        text-green-200/70
        text-sm
        tracking-[0.25em]
        uppercase
      `}
    >
      The Ultimate Word Puzzle Game
    </p>

  </div>

 ) : LunarNewYearTheme ? (
  /* LUNAR NEW YEAR – FIRE GOAT */
  <div className="mb-4 relative">
    {/* Soft goat head watermark */}
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 0.12, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.2 }}
    >
    
<svg
  width="180"
  height="180"
  viewBox="0 0 200 200"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  className="text-amber-300"
>
  {/* Left curved horn */}
  <path
    d="M72 75
       C55 58 43 42 48 20
       C53 32 64 40 67 51
       C69 59 75 65 80 68
       Z"
    fill="currentColor"
  />

  {/* Right curved horn */}
  <path
    d="M128 75
       C145 58 157 42 152 20
       C147 32 136 40 133 51
       C131 59 125 65 120 68
       Z"
    fill="currentColor"
  />

  {/* Left pointed ear */}
  <path
    d="M62 91
       Q38 77 17 83
       Q32 103 59 112
       Z"
    fill="currentColor"
  />

  {/* Right pointed ear */}
  <path
    d="M138 91
       Q162 77 183 83
       Q168 103 141 112
       Z"
    fill="currentColor"
  />

  {/* Main goat face */}
  <path
    d="M65 76
       Q100 58 135 76
       L143 112
       Q140 145 119 160
       Q100 173 81 160
       Q60 145 57 112
       Z"
    fill="currentColor"
    opacity="0.5"
  />

  {/* Muzzle */}
  <path
    d="M76 137
       Q100 125 124 137
       Q130 151 115 158
       Q100 165 85 158
       Q70 151 76 137Z"
    fill="currentColor"
  />

  {/* Beard */}
  <path
    d="M85 158
       Q100 164 115 158
       Q113 180 100 190
       Q87 180 85 158Z"
    fill="currentColor"
  />

  {/* Eyes */}
  <ellipse cx="81" cy="108" rx="5" ry="7" fill="#1a0505" />
  <ellipse cx="119" cy="108" rx="5" ry="7" fill="#1a0505" />

  {/* Nose */}
  <path
    d="M91 145 Q100 139 109 145 Q106 153 100 153 Q94 153 91 145Z"
    fill="#1a0505"
    opacity="0.7"
  />

  {/* Mouth */}
  <path
    d="M100 153 L100 160"
    stroke="#1a0505"
    strokeWidth="2"
    strokeLinecap="round"
  />
</svg>
   
    </motion.div>
<AnimatePresence>
    <motion.h1
      className={`${maShanZheng.className} relative z-10 text-5xl md:text-6xl font-bold tracking-wide`}
      animate={{
        textShadow: [
          "0 0 8px rgba(220,38,38,0.5), 0 0 18px rgba(251,191,36,0.3)",
          "0 0 16px rgba(220,38,38,0.9), 0 0 32px rgba(251,191,36,0.55)",
          "0 0 8px rgba(220,38,38,0.5), 0 0 18px rgba(251,191,36,0.3)",
        ],
      }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-red-400">Word</span>
      <span className="text-amber-300">igon</span>
    </motion.h1>

    <motion.div
      initial={{ opacity: 0, x: 10, y: 5 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`
        ${maShanZheng.className}
        absolute right-[-18px] top-[-28px] z-10
        rotate-[-8deg] text-2xl md:text-3xl
        text-amber-300 pointer-events-none select-none whitespace-nowrap
      `}
      style={{
        textShadow: `
          0 0 6px rgba(251,191,36,0.9),
          0 0 14px rgba(220,38,38,0.7),
          0 0 24px rgba(251,191,36,0.5)
        `,
      }}
    >
   {showChinese ? "农历新年" : "Lunar New Year"}
    </motion.div>
</AnimatePresence>
    <p
      className={`${maShanZheng.className} relative z-10 mt-5 text-amber-100/70 text-sm tracking-[0.25em] uppercase`}
    >
      The Ultimate Word Puzzle Game
    </p>
  </div>

) : ThanksgivingTheme ? (
  /* THANKSGIVING TITLE */
  <div className="mb-4 relative">
    <motion.h1
      className={`${cinzel.className} text-5xl md:text-6xl font-bold tracking-wide`}
      animate={{
        textShadow: [
          "0 0 6px rgba(251,146,60,0.5), 0 0 14px rgba(180,83,9,0.35)",
          "0 0 14px rgba(251,146,60,0.9), 0 0 32px rgba(220,38,38,0.5)",
          "0 0 6px rgba(251,146,60,0.5), 0 0 14px rgba(180,83,9,0.35)",
        ],
      }}
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-amber-400">Word</span>
      <span className="text-orange-500">igon</span>
    </motion.h1>

    <motion.div
      initial={{ opacity: 0, x: 10, y: 5 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`
        ${cinzel.className}
        absolute right-[-30px] top-[-26px]
        rotate-[-8deg] text-2xl md:text-3xl
        text-red-400 pointer-events-none select-none whitespace-nowrap
      `}
      style={{
        textShadow: `
          0 0 6px rgb(234, 88, 12),
          0 0 14px rgba(180, 83, 9, 0.7),
          0 0 24px rgb(153, 27, 27)
        `,
      }}
    >
      Thanksgiving
    </motion.div>

    <p className={`${cinzel.className} mt-5 text-amber-200/70 text-sm tracking-[0.25em] uppercase`}>
      The Ultimate Word Puzzle Game
    </p>
  </div>  ) : NewYearTheme ? (
  /* NEW YEAR 2027 TITLE */
  <div className="mb-4 relative">
    <motion.h1
      className={`${orbitron.className} text-5xl md:text-6xl font-bold tracking-wide`}
      animate={{
        textShadow: [
          "0 0 8px rgba(251,191,36,0.5), 0 0 18px rgba(236,72,153,0.3)",
          "0 0 16px rgba(251,191,36,0.9), 0 0 36px rgba(34,211,238,0.5)",
          "0 0 8px rgba(251,191,36,0.5), 0 0 18px rgba(236,72,153,0.3)",
        ],
      }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-amber-300">Word</span>
      <span className="text-cyan-300">igon</span>
    </motion.h1>

    {/* 2027 label */}
    <motion.div
      initial={{ opacity: 0, x: 10, y: 5 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`
        ${orbitron.className}
        absolute
        right-[-22px]
        top-[-28px]
        rotate-[-8deg]
        text-3xl
        md:text-4xl
        font-bold
        text-amber-300
        pointer-events-none
        select-none
        whitespace-nowrap
      `}
      style={{
        textShadow: `
          0 0 6px rgba(251,191,36,0.9),
          0 0 14px rgba(236,72,153,0.7),
          0 0 24px rgba(34,211,238,0.5)
        `,
      }}
    >
      2027
    </motion.div>

    <p
      className={`${orbitron.className} mt-5 text-amber-100/70 text-sm tracking-[0.25em] uppercase`}
    >
      The Ultimate Word Puzzle Game
    </p>
  </div> ) : BlvdTheme ? (
 
  /* BOULEVARD SIGN */
  <div className="mb-4">

    <div className="neon-sign">

      <motion.div
        animate={{
          opacity: neonPhase === "purple" ? 1 : 0.15,
        }}
        transition={{ duration: 0.15 }}
        className="neon-word purple"
      >
        {"WORD".split("").map((letter, index) => (
          <span
            key={index}
            className="led-letter"
          >
            {letter}
          </span>
        ))}
      </motion.div>

      <motion.div
        animate={{
          opacity: neonPhase === "green" ? 1 : 0.15,
        }}
        transition={{ duration: 0.15 }}
        className="neon-word green"
      >
        {"IGON".split("").map((letter, index) => (
          <span
            key={index}
            className="led-letter"
          >
            {letter}
          </span>
        ))}
        
      </motion.div>

      {BlvdTheme && (
  <motion.div
    initial={{ opacity: 0, x: 10, y: 5 }}
    animate={{ opacity: 1, x: 0, y: 0 }}
    transition={{ duration: 0.8, delay: 0.3 }}
    className={`
      ${lobster.className}
      absolute
      right-[-18px]
 
      top-[-20px]
      rotate-[-8deg]
      text-3xl
      md:text-4xl
      text-red-300
      pointer-events-none
      select-none
      whitespace-nowrap
    `}
    style={{
      textShadow: `
        0 0 4px rgba(252, 0, 0, 0.9),
        0 0 10px rgba(243, 6, 6, 0.8),
        0 0 22px rgba(209, 0, 0, 0.55)
      `,
    }}
  >
    Puzzlevard
  </motion.div>
) }

    </div>

    


    <p className="mt-5 text-white/45 text-sm tracking-[0.35em] uppercase">
      The Ultimate Word Puzzle Game
    </p>

  </div>
) : (
  /* YOUR EXISTING TITLE */
  <>
    <div className="flex items-center justify-center gap-3 mb-2">

      {isWorldCupTheme && (
        <Trophy className="w-8 h-8 text-yellow-300" />
      )}

      <h1
        className={
          isWorldCupTheme
            ? "soccer-title"
            : "text-5xl md:text-6xl font-extrabold text-white"
        }
      >
        Wordigon
      </h1>

      {isWorldCupTheme && (
        <Trophy className="w-8 h-8 text-yellow-300" />
      )}

    </div>

    <p
      className={
        isWorldCupTheme
          ? "soccer-subtitle"
          : "text-xl text-gray-400 font-semibold"
      }
    >
      The Ultimate Word Puzzle Game
    </p>
  </>
)}
</motion.div>

       

        {/* Menu Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-6 items-center"
        >
  {HalloweenTheme ? (
    <>
      <HalloweenButton onClick={() => openPopup("help")}>
          <div className={` ${eater.className} flex items-center justify-center gap-2`}>
        <BookOpen className="w-5 h-5" />
        <span>How to Play</span>
       </div> 
      </HalloweenButton>

      <HalloweenButton onClick={() => openPopup("options")}>
        <div className={` ${eater.className} flex items-center justify-center gap-2`}>
        <Settings className="w-5 h-5" />
        <span>Options</span>
        </div>
      </HalloweenButton>
    
      <HalloweenButton
        onClick={() => router.push("/levels")}
        featured
      >
        <div className={` ${eater.className} flex items-center justify-center gap-2`}>
        <Gamepad2 className="w-5 h-5" />
        <span>Play Game</span>
         </div>
      </HalloweenButton>

      <HalloweenButton onClick={() => openPopup("about")}>
        <div className={` ${eater.className} flex items-center justify-center gap-2`}>
        <Info className="w-5 h-5" />
        <span>About</span>
        </div>
      </HalloweenButton>

      <HalloweenButton onClick={() => openPopup("community")}>
        <div className={`${eater.className} flex items-center justify-center gap-2`}>
        <Settings className="w-5 h-5" />
        <span>Community</span>
        </div>
      </HalloweenButton>
    </>
    ) : ThanksgivingTheme ? (
  <>
    <ThanksgivingButton onClick={() => openPopup("help")}>
      <div className={`${cinzel.className} flex items-center justify-center gap-2`}>
        <BookOpen className="w-5 h-5" />
        <span>How to Play</span>
      </div>
    </ThanksgivingButton>

    <ThanksgivingButton onClick={() => openPopup("options")}>
      <div className={`${cinzel.className} flex items-center justify-center gap-2`}>
        <Settings className="w-5 h-5" />
        <span>Options</span>
      </div>
    </ThanksgivingButton>

    <ThanksgivingButton
      onClick={() => router.push("/levels")}
      featured
    >
      <div className={`${cinzel.className} flex items-center justify-center gap-2`}>
        <Gamepad2 className="w-5 h-5" />
        <span>Play Game</span>
      </div>
    </ThanksgivingButton>

    <ThanksgivingButton onClick={() => openPopup("about")}>
      <div className={`${cinzel.className} flex items-center justify-center gap-2`}>
        <Info className="w-5 h-5" />
        <span>About</span>
      </div>
    </ThanksgivingButton>

    <ThanksgivingButton onClick={() => openPopup("community")}>
      <div className={`${cinzel.className} flex items-center justify-center gap-2`}>
        <Users className="w-5 h-5" />
        <span>Community</span>
      </div>
    </ThanksgivingButton>
  </>
  ) : LunarNewYearTheme ? (
  <>
    <LunarNewYearButton onClick={() => openPopup("help")}>
      <div className={`${maShanZheng.className} flex items-center justify-center gap-2`}>
        <BookOpen className="w-5 h-5" />
        <span>How to Play</span>
      </div>
    </LunarNewYearButton>

    <LunarNewYearButton onClick={() => openPopup("options")}>
      <div className={`${maShanZheng.className} flex items-center justify-center gap-2`}>
        <Settings className="w-5 h-5" />
        <span>Options</span>
      </div>
    </LunarNewYearButton>

    <LunarNewYearButton
      onClick={() => router.push("/levels")}
      featured
    >
      <div className={`${maShanZheng.className} flex items-center justify-center gap-2`}>
        <Gamepad2 className="w-5 h-5" />
        <span>Play Game</span>
      </div>
    </LunarNewYearButton>

    <LunarNewYearButton onClick={() => openPopup("about")}>
      <div className={`${maShanZheng.className} flex items-center justify-center gap-2`}>
        <Info className="w-5 h-5" />
        <span>About</span>
      </div>
    </LunarNewYearButton>

    <LunarNewYearButton onClick={() => openPopup("community")}>
      <div className={`${maShanZheng.className} flex items-center justify-center gap-2`}>
        <Users className="w-5 h-5" />
        <span>Community</span>
      </div>
    </LunarNewYearButton>
  </>
  ) : NewYearTheme ? (
  <>
    <NewYearButton onClick={() => openPopup("help")}>
      <div className="flex items-center justify-center gap-2">
        <BookOpen className="w-5 h-5" />
        <span>How to Play</span>
      </div>
    </NewYearButton>

    <NewYearButton onClick={() => openPopup("options")}>
      <div className="flex items-center justify-center gap-2">
        <Settings className="w-5 h-5" />
        <span>Options</span>
      </div>
    </NewYearButton>

    <NewYearButton
      onClick={() => router.push("/levels")}
      featured
    >
      <div className="flex items-center justify-center gap-2">
        <Gamepad2 className="w-5 h-5" />
        <span>Play Game</span>
      </div>
    </NewYearButton>

    <NewYearButton onClick={() => openPopup("about")}>
      <div className="flex items-center justify-center gap-2">
        <Info className="w-5 h-5" />
        <span>About</span>
      </div>
    </NewYearButton>

    <NewYearButton onClick={() => openPopup("community")}>
      <div className="flex items-center justify-center gap-2">
        <Users className="w-5 h-5" />
        <span>Community</span>
      </div>
    </NewYearButton>
  </>
  )  : ChristmasTheme ? (

  <>
    <ChristmasButton onClick={() => openPopup("help")}>
      <div className={`${christmasFont.className} flex items-center justify-center gap-2`}>
        <BookOpen className="w-5 h-5" />
        <span>How to Play</span>
      </div>
    </ChristmasButton>

    <ChristmasButton onClick={() => openPopup("options")}>
      <div className={`${christmasFont.className} flex items-center justify-center gap-2`}>
        <Settings className="w-5 h-5" />
        <span>Options</span>
      </div>
    </ChristmasButton>

    <ChristmasButton
      onClick={() => router.push("/levels")}
      featured
    >
      <div className={`${christmasFont.className} flex items-center justify-center gap-2`}>
        <Gamepad2 className="w-5 h-5" />
        <span>Play Game</span>
      </div>
    </ChristmasButton>

    <ChristmasButton onClick={() => openPopup("about")}>
      <div className={`${christmasFont.className} flex items-center justify-center gap-2`}>
        <Info className="w-5 h-5" />
        <span>About</span>
      </div>
    </ChristmasButton>

    <ChristmasButton onClick={() => openPopup("community")}>
      <div className={`${christmasFont.className} flex items-center justify-center gap-2`}>
        <Users className="w-5 h-5" />
        <span>Community</span>
      </div>
    </ChristmasButton>
  </>

) : (
    <>
      <NeonButton
        onClick={() => openPopup("help")}
        color="purple"
        seasonal={BlvdTheme}
      >
        <div className="flex items-center justify-center gap-2">
          <BookOpen className="w-5 h-5" />
          <span>How to Play</span>
        </div>
      </NeonButton>

      <NeonButton
        onClick={() => openPopup("options")}
        color="green"
        seasonal={BlvdTheme}
      >
        <div className="flex items-center justify-center gap-2">
          <Settings className="w-5 h-5" />
          <span>Options</span>
        </div>
      </NeonButton>

      <NeonButton
        onClick={() => router.push("/levels")}
        color="yellow"
        seasonal={BlvdTheme}
        featured
      >
        <div className="flex items-center justify-center gap-2">
          <Gamepad2 className="w-5 h-5" />
          <span>Play Game</span>
        </div>
      </NeonButton>

      <NeonButton
        onClick={() => openPopup("about")}
        color="purple"
        seasonal={BlvdTheme}
      >
        <div className="flex items-center justify-center gap-2">
          <Info className="w-5 h-5" />
          <span>About</span>
        </div>
      </NeonButton>

      <NeonButton
        onClick={() => openPopup("community")}
        color="green"
        seasonal={BlvdTheme}
      >
        <div className="flex items-center justify-center gap-2">
          <Settings className="w-5 h-5" />
          <span>Community</span>
        </div>
      </NeonButton>
    </>
  )}
        </motion.div>

        {/* Footer */}
      <motion.h1
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.6 }}
  className="absolute bottom-10 text-white/50 text-sm font-semibold"
>
  <span className="flex items-center justify-center gap-2">
    <Gamepad2 className="w-4 h-4" />
    <span>Made by Yakazuba Games</span>
  </span>
</motion.h1>
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {activePopup && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
             className={`${
  isWorldCupTheme && activePopup !== "community"
    ? "soccer-container"
    : "bg-gray-900 border border-gray-700"
} p-8 rounded-2xl shadow-2xl max-w-md w-full text-center`}
            >
           <h2 className="flex items-center justify-center gap-2 text-3xl font-bold mb-4 capitalize text-white">
  {activePopup === "help" && (
    <>
      <BookOpen className="w-8 h-8" />
      <span>How to Play</span>
    </>
  )}

  {activePopup === "about" && (
    <>
      <Info className="w-8 h-8" />
      <span>About Wordigon</span>
    </>
  )}

  {activePopup === "options" && (
  <>
    <Settings className="w-8 h-8" />
    <span>Options</span>
  </>
)}

    {activePopup === "community" && (
    <>
      <Users className="w-8 h-8" />
      <span>Community</span>
    </>
  )}
</h2>

              <p className="text-white/80 mb-6 leading-relaxed">
                {activePopup === "help" &&
                  "Form words by selecting adjacent tiles on the soccer pitch. Match longer words to earn more points and advance through the levels. The longer the word, the bigger your score!"}

                {activePopup === "about" &&
                  "Wordigon is a word-forming puzzle game inspired by Bookworm Adventures and Scrabble. This special World Cup edition brings the excitement of soccer to your word game experience!"}
              </p>

               {activePopup === "community" && (
  <div className="space-y-4 mb-6">
    <p className="text-white/80">
      Join the Wordigon community to report bugs, suggest ideas,
      compete with other players and stay updated!
    </p>

    <button
      onClick={() =>
        window.open("https://discord.gg/mUmkBqpTF", "_blank")
      }
     className={`${
  isWorldCupTheme && activePopup !== "community"
    ? "soccer-container"
    : "bg-gray-900 border border-gray-700"
} p-8 rounded-2xl shadow-2xl max-w-md w-full text-center`}
    >
      <MessageCircle className="w-5 h-5" />
      Join Discord
    </button>

    
  </div>
)}

{activePopup === "options" && (
  <div className="space-y-6 text-left">

    <div>
      <div className="flex justify-between mb-2">
        <span className="text-white font-semibold">
          Music Volume
        </span>

        <span className="text-cyan-300">
          {Math.round((musicVolume ?? 0) * 100)}%
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={musicVolume}
        onChange={(e) =>
          setMusicVolume?.(Number(e.target.value))
        }
        className="w-full accent-cyan-500"
      />
    </div>

  </div>
)}

              <button
                onClick={closePopup}
               className="bg-gray-900 border border-gray-700 hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}

       
      </AnimatePresence>
    </div>
  );
}
