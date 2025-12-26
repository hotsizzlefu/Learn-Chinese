import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { Volume2, Play, Eraser } from 'lucide-react';

const CharacterWriter = ({ char, onComplete }) => {
  const writerRef = useRef(null);
  const writerInstance = useRef(null);
  const [size, setSize] = useState(300);

  // Handle responsive sizing
  useEffect(() => {
    const updateSize = () => {
      // Screen width minus padding (approx 40px-60px)
      // Max size 320px for larger screens
      const newSize = Math.min(window.innerWidth - 64, 320);
      setSize(newSize > 0 ? newSize : 300);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (!writerRef.current) return;

    // Clear previous instance
    writerRef.current.innerHTML = '';

    const writer = HanziWriter.create(writerRef.current, char, {
      width: size,
      height: size,
      padding: 10, // Reduced padding for mobile
      showOutline: true,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 200,
      strokeColor: '#451a03',
      radicalColor: '#ec4899',
      highlightColor: '#f59e0b',
      outlineColor: '#ddd',
      drawingWidth: 20,
      showCharacter: false,
    });

    writerInstance.current = writer;

    startQuiz();

    return () => {
        // Cleanup if necessary
    };
  }, [char, size]);

  const startQuiz = () => {
    if (writerInstance.current) {
        writerInstance.current.cancelQuiz();
        writerInstance.current.hideCharacter();
        writerInstance.current.showOutline();
        
        writerInstance.current.quiz({
            onComplete: (summary) => {
                onComplete && onComplete(summary);
            }
        });
    }
  };

  const playAnimation = () => {
    if (writerInstance.current) {
        writerInstance.current.cancelQuiz();
        writerInstance.current.animateCharacter({
            onComplete: () => {
                startQuiz();
            }
        });
    }
  };

  const playSound = () => {
    const utterance = new SpeechSynthesisUtterance(char);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md mx-auto">
       <div className="relative bg-white p-2 sm:p-4 rounded-3xl shadow-xl border-4 border-orange-100 touch-none">
          {/* Container for HanziWriter */}
          <div ref={writerRef} className="cursor-pointer bg-orange-50/30 rounded-xl" />
          
          {/* Grid lines */}
          <div className="absolute inset-2 sm:inset-4 pointer-events-none opacity-20 border-2 border-dashed border-red-300 rounded-xl">
             <div className="absolute top-1/2 left-0 w-full h-px bg-red-300 border-t border-dashed transform -translate-y-1/2"></div>
             <div className="absolute left-1/2 top-0 h-full w-px bg-red-300 border-l border-dashed transform -translate-x-1/2"></div>
          </div>
       </div>

       <div className="grid grid-cols-3 gap-3 w-full px-2 sm:px-4">
          <button 
            onClick={playAnimation} 
            className="btn btn-secondary flex flex-col items-center justify-center gap-1 py-2 text-sm sm:text-base"
          >
             <Play size={20} />
             <span>看笔画</span>
          </button>
          
          <button 
            onClick={playSound} 
            className="btn btn-primary flex flex-col items-center justify-center gap-1 py-2 text-sm sm:text-base"
          >
             <Volume2 size={20} />
             <span>听读音</span>
          </button>

          <button 
            onClick={startQuiz} 
            className="btn btn-outline flex flex-col items-center justify-center gap-1 py-2 text-sm sm:text-base"
          >
             <Eraser size={20} />
             <span>重写</span>
          </button>
       </div>
    </div>
  );
};

export default CharacterWriter;
