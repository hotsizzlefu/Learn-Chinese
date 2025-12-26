import React, { useState, useEffect, useRef } from 'react';
import { days, dayLabels, generateWeeklyPlan } from './data/characters';
import CharacterWriter from './components/CharacterWriter';
import SuccessModal from './components/SuccessModal';
import { Music, VolumeX, Star, Calendar, RefreshCw, Play, ArrowLeft } from 'lucide-react';

function App() {
  const [view, setView] = useState('welcome'); // 'welcome' or 'app'
  
  // State for data
  const [weeklyData, setWeeklyData] = useState(() => {
    const saved = localStorage.getItem('chinese-app-plan');
    if (saved) return JSON.parse(saved);
    return generateWeeklyPlan();
  });

  const [currentDay, setCurrentDay] = useState(() => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return days.includes(today) ? today : 'Monday';
  });
  
  // Track completed chars: { 'Monday': [0, 1, 2], 'Tuesday': [] } - indices of completed chars
  const [completedChars, setCompletedChars] = useState(() => {
    const saved = localStorage.getItem('chinese-app-progress');
    return saved ? JSON.parse(saved) : {};
  });

  const [charIndex, setCharIndex] = useState(0);
  
  const [scores, setScores] = useState(() => {
    const saved = localStorage.getItem('chinese-app-scores');
    return saved ? JSON.parse(saved) : { total: 0, daily: {} };
  });
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isTraditional, setIsTraditional] = useState(false);
  
  const audioRef = useRef(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('chinese-app-plan', JSON.stringify(weeklyData));
  }, [weeklyData]);

  useEffect(() => {
    localStorage.setItem('chinese-app-progress', JSON.stringify(completedChars));
  }, [completedChars]);

  useEffect(() => {
    localStorage.setItem('chinese-app-scores', JSON.stringify(scores));
  }, [scores]);

  // Handle music
  useEffect(() => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.play().catch(e => {
            console.log("Audio play failed (interaction needed):", e);
            setIsMusicPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMusicPlaying]);

  const refreshPlan = () => {
    if (window.confirm('确定要刷新本周的汉字吗？进度将被重置。')) {
        const newPlan = generateWeeklyPlan();
        setWeeklyData(newPlan);
        setCompletedChars({});
        setScores({ total: 0, daily: {} });
        setCharIndex(0);
    }
  };

  const handleStart = () => {
    setView('app');
    // Try to auto-play music on interaction
    setIsMusicPlaying(true);
  };

  const currentList = weeklyData[currentDay] || [];
  const currentChar = currentList[charIndex];
  const displayChar = currentChar ? (isTraditional ? (currentChar.traditional || currentChar.char) : currentChar.char) : '';
  const progress = Math.min(((charIndex) / currentList.length) * 100, 100);

  const handleComplete = (summary) => {
    // Add score
    setScores(prev => {
      const dayScore = (prev.daily[currentDay] || 0) + 1;
      return {
        ...prev,
        total: prev.total + 1,
        daily: {
          ...prev.daily,
          [currentDay]: dayScore
        }
      };
    });
    
    // Mark as completed
    setCompletedChars(prev => {
        const dayProgress = prev[currentDay] || [];
        if (!dayProgress.includes(charIndex)) {
            return {
                ...prev,
                [currentDay]: [...dayProgress, charIndex]
            };
        }
        return prev;
    });
    
    // Play success sound
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(500, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
        console.error("Audio context error", e);
    }

    setShowSuccess(true);
  };

  const handleNext = () => {
    setShowSuccess(false);
    if (charIndex < currentList.length - 1) {
      setCharIndex(prev => prev + 1);
    } else {
      alert("恭喜！你完成了今天的练习！");
      setCharIndex(0);
    }
  };

  const handleReplay = () => {
    setShowSuccess(false);
  };

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  };

  const isDayCompleted = (day) => {
    const dayData = weeklyData[day] || [];
    const completedIndices = completedChars[day] || [];
    return dayData.length > 0 && completedIndices.length >= dayData.length;
  };

  if (view === 'welcome') {
      return (
        <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
           {/* Decorative background */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-yellow-200/50 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-200/50 rounded-full blur-3xl"></div>

          <div className="z-10 text-center animate-bounce mb-8">
             <span className="text-8xl">✍️</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-orange-600 mb-4 tracking-wider" style={{ fontFamily: 'ZCOOL KuaiLe' }}>
            天天学写字
          </h1>
          <p className="text-xl text-orange-800 mb-12 font-bold opacity-80">
            快乐习字，每天进步一点点！
          </p>
          
          <button 
            onClick={handleStart}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-orange-500 font-lg rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600 hover:bg-orange-600 hover:scale-110 shadow-lg"
          >
            <Play className="mr-2 w-6 h-6 fill-current" />
            <span className="text-2xl">开始练习</span>
            <div className="absolute -inset-3 rounded-full bg-orange-400 opacity-20 group-hover:opacity-40 animate-pulse"></div>
          </button>
        </div>
      );
  }

  return (
    <div className="min-h-screen pb-10 bg-orange-50 relative overflow-hidden flex flex-col">
      {/* Audio Element */}
      <audio ref={audioRef} loop onError={(e) => console.error("Audio error:", e)}>
        <source src="https://upload.wikimedia.org/wikipedia/commons/5/59/The_Entertainer_-_Scott_Joplin_-_Ragtime_Piano.ogg" type="audio/ogg" />
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => setView('welcome')}
                        className="p-2 rounded-full hover:bg-orange-100 text-orange-600 transition-colors"
                        title="返回首页"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <h1 className="text-2xl font-black text-orange-600">天天学写字</h1>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setIsTraditional(!isTraditional)} 
                        className="bg-orange-100 px-3 py-1 rounded-full text-orange-700 font-bold text-sm hover:bg-orange-200"
                    >
                        {isTraditional ? '繁' : '简'}
                    </button>
                    <button onClick={toggleMusic} className="bg-orange-100 p-1.5 rounded-full text-orange-600 hover:bg-orange-200">
                        {isMusicPlaying ? <Music size={20} /> : <VolumeX size={20} />}
                    </button>
                </div>
            </div>

            {/* Day Selector Bar */}
            <div className="flex justify-between items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {days.map((day) => {
                    const isActive = currentDay === day;
                    const isCompleted = isDayCompleted(day);
                    const label = dayLabels[day];
                    
                    return (
                        <button
                            key={day}
                            onClick={() => {
                                setCurrentDay(day);
                                setCharIndex(0);
                            }}
                            className={`
                                flex flex-col items-center justify-center min-w-[3.5rem] py-2 rounded-xl transition-all
                                ${isActive 
                                    ? 'bg-orange-500 text-white shadow-md scale-105' 
                                    : isCompleted 
                                        ? 'bg-green-100 text-green-700 border-2 border-green-200'
                                        : 'bg-gray-100 text-gray-400'
                                }
                            `}
                        >
                            <span className="text-xs font-bold mb-0.5">{label}</span>
                            <div className={`w-2 h-2 rounded-full ${isCompleted ? 'bg-green-500' : (isActive ? 'bg-white' : 'bg-gray-300')}`}></div>
                        </button>
                    );
                })}
                
                <div className="w-px h-8 bg-gray-200 mx-1"></div>
                
                <button 
                    onClick={refreshPlan}
                    className="flex flex-col items-center justify-center min-w-[3rem] text-gray-400 hover:text-orange-500"
                    title="换一批字"
                >
                    <RefreshCw size={20} />
                    <span className="text-[10px] mt-1">换一批</span>
                </button>
            </div>
          </div>
      </header>

      {/* Score Board */}
      <div className="max-w-4xl mx-auto w-full px-4 mt-4 grid grid-cols-2 gap-4">
         <div className="bg-white p-3 rounded-2xl shadow-sm flex items-center justify-center gap-3 border border-orange-100">
            <div className="bg-yellow-100 p-2 rounded-full">
                <Calendar size={20} className="text-yellow-600" />
            </div>
            <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-bold">今日得分</span>
                <span className="text-xl font-black text-gray-800">{scores.daily[currentDay] || 0}</span>
            </div>
         </div>
         
         <div className="bg-white p-3 rounded-2xl shadow-sm flex items-center justify-center gap-3 border border-orange-100">
            <div className="bg-orange-100 p-2 rounded-full">
                <Star size={20} className="text-orange-600" />
            </div>
            <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-bold">本周总分</span>
                <span className="text-xl font-black text-gray-800">{scores.total}</span>
            </div>
         </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-md mx-auto px-6 mt-6 mb-2 w-full">
        <div className="flex justify-between text-sm text-gray-500 mb-1 font-bold">
          <span>{dayLabels[currentDay]}进度</span>
          <span>{charIndex + 1} / {currentList.length}</span>
        </div>
        <div className="h-4 bg-orange-100 rounded-full overflow-hidden border border-orange-200">
          <div 
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 w-full flex flex-col items-center">
        {!currentChar ? (
             <div className="text-center mt-20 text-gray-400">加载中...</div>
        ) : (
            <>
                <div className="text-center mb-4 sm:mb-6 mt-4">
                <div className="inline-block relative">
                    <h2 className="text-7xl sm:text-[6rem] leading-none font-medium text-gray-800 transition-all duration-300" style={{ fontFamily: 'KaiTi, serif' }}>
                        {displayChar}
                    </h2>
                    <div className="absolute -top-2 -right-4 sm:-top-4 sm:-right-8 bg-pink-500 text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-sm sm:text-lg font-bold shadow-md transform rotate-12">
                        {currentChar.pinyin}
                    </div>
                </div>
                <p className="text-gray-500 text-lg sm:text-xl mt-2 font-bold">{currentChar.definition}</p>
                </div>

                <CharacterWriter 
                    key={`${currentDay}-${charIndex}-${isTraditional}`} // Force remount on change
                    char={displayChar}
                    onComplete={handleComplete}
                />
            </>
        )}
      </main>

      <SuccessModal 
        show={showSuccess} 
        onNext={handleNext} 
        onReplay={handleReplay} 
      />
      
      <div className="text-center py-6 text-orange-300 text-sm font-bold">
        加油！每天坚持练习哦！
      </div>
    </div>
  )
}

export default App
