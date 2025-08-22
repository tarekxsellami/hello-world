import React from 'react';

export const SpeechBubble = ({text}) => {
    return (
        <div className="flex justify-center mb-12">
          <div className="relative inline-block">
            {/* Main bubble */}
            <div 
              className="relative px-8 py-6 bg-yellow-400 border-2 border-black"
              style={{
                imageRendering: 'pixelated',
                boxShadow: `2px 2px 0 rgba(0,0,0,0.3)`
              }}
            >
              <div 
                className="text-sm font-bold tracking-wider text-black"
                style={{ 
                  fontFamily: 'monospace',
                  textShadow: '1px 1px 0 rgba(0,0,0,0.2)'
                }}
              >
                {text}
              </div>
            </div>
            
            {/* Tail of speech bubble */}
            <div className="absolute -bottom-4 left-8">
              <div 
                className="w-0 h-0 "
                style={{
                  borderLeft: '16px solid transparent',
                  borderRight: '8px solid transparent',
                  borderTop: `16px solid black`,
                }}
              ></div>
              <div 
                className="w-0 h-0 absolute"
                style={{
                  borderLeft: '12px solid transparent',
                  borderRight: '6px solid transparent',
                  borderTop: `12px solid yellow`,
                  top: `-${2}px`,
                  left: `${2/2}px`
                }}
              ></div>
            </div>
          </div>
        </div>
    );
};