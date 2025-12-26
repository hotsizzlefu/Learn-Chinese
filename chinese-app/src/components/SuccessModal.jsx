import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, ArrowRight, RotateCcw } from 'lucide-react';

const SuccessModal = ({ onNext, onReplay, show }) => {
  useEffect(() => {
    if (show) {
      // Fire confetti from left and right
      const count = 200;
      const defaults = {
        origin: { y: 0.7 }
      };

      function fire(particleRatio, opts) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        });
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
      });

      fire(0.2, {
        spread: 60,
      });

      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
      });

      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
      });

      fire(0.1, {
        spread: 120,
        startVelocity: 45,
      });
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300 p-4">
      <div className="bg-white rounded-[2rem] p-6 sm:p-8 max-w-sm w-full text-center transform transition-all scale-100 shadow-2xl border-8 border-yellow-300 relative overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-100 rounded-full -translate-x-1/2 -translate-y-1/2 z-0"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-pink-100 rounded-full translate-x-1/2 translate-y-1/2 z-0"></div>
        
        <div className="relative z-10">
            <div className="mx-auto bg-yellow-100 w-28 h-28 rounded-full flex items-center justify-center mb-6 border-4 border-yellow-200">
            <Trophy className="w-14 h-14 text-yellow-500 animate-bounce" />
            </div>
            
            <h2 className="text-3xl font-black text-gray-800 mb-2 tracking-wide">太棒了!</h2>
            <p className="text-gray-500 mb-8 text-lg font-medium">成功完成练习，积分 +1</p>
            
            <div className="flex gap-4 justify-center">
            <button 
                onClick={onReplay}
                className="flex-1 btn btn-outline flex items-center justify-center gap-2 py-3 text-lg"
            >
                <RotateCcw size={20} />
                再写一次
            </button>
            <button 
                onClick={onNext}
                className="flex-1 btn btn-primary flex items-center justify-center gap-2 py-3 text-lg shadow-lg shadow-orange-200 hover:shadow-xl hover:translate-y-[-2px] transition-all"
            >
                下一题
                <ArrowRight size={20} />
            </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
