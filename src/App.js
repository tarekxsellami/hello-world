import React, { useState } from "react";
import { Cat } from './components/Cat';
import { EggStage1, EggStage2, EggStage3, EggStage4, EggStage5 } from './components/Eggs';
import { SpeechBubble } from "./components/SpeechBubble";
import "./index.css";


const CrackingEgg = () => {
  const [crackLevel, setCrackLevel] = useState(0);
  const maxCracks = 4; // 0-4 (5 total stages)

  const handleEggClick = () => {
    setCrackLevel((prev) => Math.min(prev + 1, maxCracks));
  };

  const renderEggStage = () => {
    switch (crackLevel) {
      case 0:
        return <EggStage1 />;
      case 1:
        return <EggStage2 />;
      case 2:
        return <EggStage3 />;
      case 3:
        return <EggStage4 />;
      case 4:
        return <EggStage5 />;
      default:
        return <EggStage1 />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-slate-900 to-black p-8">
      <div className="relative w-full">
        {crackLevel === 0 && (
          <div
            className="absolute -top-[260px] left-[60px] w-full"
            style={{
              animation: "bounceY 1.5s ease-in-out 0.6s infinite",
              scale: 1.5,
            }}
          >
            <SpeechBubble text="Tap the egg!" />
          </div>
        )}
        <div
          className="absolute cursor-pointer transition-all duration-300 drop-shadow-lg transform scale-[4] left-1/2 -ml-8 bottom-0 -mb-12 "
          onClick={handleEggClick}
        >
          {renderEggStage()}

          {/* Cat rising from inside the broken egg */}
          {crackLevel >= maxCracks && (
            <>
              <div
                className="absolute bottom-1 left-1/2 transform -translate-x-1/2  -z-10"
                style={{
                  animation: "catRise 2s ease-out forwards",
                }}
              >
                <div className="transform scale-80">
                  <Cat />
                </div>
              </div>

              {/* Speech bubble positioned above the cat, appears after cat animation */}
              <div
                className="absolute left-1/2 transform -translate-x-1/2"
                style={{
                  bottom: "0px",
                  left: "-30px",
                  animation:
                    "bubbleFadeIn 0.5s ease-out 2s forwards, bounceY 1.5s ease-in-out 0.6s infinite",
                  opacity: 0,
                }}
              >
                <div className="transform scale-[0.4]">
                  <SpeechBubble text="Meow, World!" />
                </div>
              </div>
            </>
          )}
        </div>
      </div>

    </div>
  );
};

export default CrackingEgg;
