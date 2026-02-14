import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCcw, 
  Car, 
  Trophy, 
  Bike, 
  User, 
  Users, 
  Footprints, 
  Shield,
  Zap
} from 'lucide-react';

const App = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [answer, setAnswer] = useState('');
  const [animating, setAnimating] = useState(false);

  const levels = [
    {
      title: "第一关：基础公式",
      formula: "路程 = 速度 × 时间",
      concept: "最基础的行程关系",
      description: "小明骑自行车去公园，速度是每分钟 200 米，骑了 5 分钟。请问他一共走了多少米？",
      target: 1000,
      unit: "米",
      v: 200,
      t: 5,
      animationType: "single"
    },
    {
      title: "第二关：相遇前奏",
      formula: "两人走的路程和 = 速度和 × 时间",
      concept: "理解“速度和”：每分钟两人一共靠近了多少米",
      description: "小红速度 60 米/分，小明速度 40 米/分。两人从甲乙两地同时出发相向而行，各自都走了 10 分钟。请问两人一共走了多少米？",
      target: 1000,
      unit: "米",
      v1: 60,
      v2: 40,
      time: 10,
      animationType: "meeting_intro"
    },
    {
      title: "第三关：相遇问题",
      formula: "速度1 × 相遇时间 + 速度2 × 相遇时间 = 总路程",
      concept: "每个人走的路程加起来，就是总路程",
      description: "小红（60米/分）和小明（40米/分）同时从甲乙两地出发，相对而行，经过 6 分钟两人在途中相遇。请问甲乙两地相距多少米？",
      target: 600,
      unit: "米",
      v1: 60,
      v2: 40,
      time: 6,
      animationType: "meeting"
    },
    {
      title: "第四关：追及问题",
      formula: "路程差 = 速度差 × 追及时间",
      concept: "快车追上慢车时，多走的那段路就是路程差",
      description: "警车追小偷。警车速度 15 米/秒，小偷速度 10 米/秒，警车用了 20 秒正好追上小偷。请问开始追时两人相距多少米？",
      target: 100,
      unit: "米",
      v_fast: 15,
      v_slow: 10,
      time: 20,
      animationType: "chase"
    },
    {
      title: "第五关：变与不变",
      formula: "路程不变：速度越大，时间越短",
      concept: "总路程一样时，速度和时间的变化规律",
      description: "同样的一段 1200 米的路。如果步行速度是 60 米/分，需要 20 分钟；如果改骑平衡车，速度提升到 120 米/分，需要多少分钟？",
      target: 10,
      unit: "分钟",
      sFixed: 1200,
      vOld: 60,
      tOld: 20,
      vNew: 120,
      animationType: "compare"
    }
  ];

  const checkAnswer = () => {
    if (parseFloat(answer) === levels[currentLevel].target) {
      setIsCorrect(true);
      setAnimating(true);
    } else {
      setIsCorrect(false);
    }
    setShowResult(true);
  };

  const nextLevel = () => {
    if (currentLevel < levels.length - 1) {
      setCurrentLevel(currentLevel + 1);
      resetLevel();
    }
  };

  const resetLevel = () => {
    setAnswer('');
    setShowResult(false);
    setAnimating(false);
  };

  const renderAnimation = () => {
    const level = levels[currentLevel];
    
    switch (level.animationType) {
      case "single":
        return (
          <div className="relative w-full h-24 bg-gray-100 rounded-lg overflow-hidden border-b-4 border-gray-300">
            <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                 style={{ left: animating ? '85%' : '5%' }}>
              <div className="flex flex-col items-center">
                <div className="bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded mb-1 whitespace-nowrap">自行车 200m/分</div>
                <Bike size={32} className="text-blue-600" />
              </div>
            </div>
            <div className="absolute bottom-1 right-2 text-green-600 font-bold text-sm">公园 🚩</div>
          </div>
        );
      case "meeting_intro":
        return (
          <div className="relative w-full h-24 bg-gray-100 rounded-lg overflow-hidden border-b-4 border-gray-300">
            <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                 style={{ left: animating ? '35%' : '5%' }}>
              <div className="flex flex-col items-center">
                <div className="bg-red-400 text-white text-[10px] px-1 rounded mb-1 whitespace-nowrap">走了 10 分钟</div>
                <User size={28} className="text-red-500" />
              </div>
            </div>
            <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                 style={{ right: animating ? '25%' : '5%' }}>
              <div className="flex flex-col items-center">
                <div className="bg-blue-400 text-white text-[10px] px-1 rounded mb-1 whitespace-nowrap">走了 10 分钟</div>
                <User size={28} className="text-blue-500 transform scale-x-[-1]" />
              </div>
            </div>
            {animating && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-white text-xs px-2 py-1 rounded-full animate-bounce font-bold">
                一共走了多少？
              </div>
            )}
          </div>
        );
      case "meeting":
        return (
          <div className="relative w-full h-24 bg-gray-100 rounded-lg overflow-hidden border-b-4 border-gray-300">
            <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                 style={{ left: animating ? '52%' : '5%' }}>
              <div className="flex flex-col items-center">
                <div className="bg-red-400 text-white text-[10px] px-1 rounded mb-1 whitespace-nowrap">小红 60m/分</div>
                <User size={28} className="text-red-500" />
              </div>
            </div>
            <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                 style={{ right: animating ? '45%' : '5%' }}>
              <div className="flex flex-col items-center">
                <div className="bg-blue-400 text-white text-[10px] px-1 rounded mb-1 whitespace-nowrap">小明 40m/分</div>
                <User size={28} className="text-blue-500 transform scale-x-[-1]" />
              </div>
            </div>
            {animating && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                相遇了！求总长
              </div>
            )}
          </div>
        );
      case "chase":
        return (
          <div className="relative w-full h-24 bg-gray-100 rounded-lg overflow-hidden border-b-4 border-gray-300">
            <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                 style={{ left: animating ? '75%' : '5%' }}>
              <div className="flex flex-col items-center">
                <div className="bg-blue-700 text-white text-[10px] px-1 rounded mb-1 whitespace-nowrap flex items-center gap-1 text-[10px]">
                  <Shield size={10}/> 警车 15m/s
                </div>
                <Car size={32} className="text-blue-800" />
              </div>
            </div>
            <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                 style={{ left: animating ? '75%' : '35%' }}>
              <div className="flex flex-col items-center">
                <div className="bg-gray-600 text-white text-[10px] px-1 rounded mb-1 whitespace-nowrap">小偷 10m/s</div>
                <Car size={26} className="text-gray-800 opacity-80" />
              </div>
            </div>
          </div>
        );
      case "compare":
        return (
          <div className="space-y-4">
            <div className="relative w-full h-16 bg-gray-50 rounded border-b-2 border-dashed border-gray-300">
              <div className="absolute bottom-1 transition-all duration-[2000ms] ease-linear" 
                   style={{ left: animating ? '85%' : '5%' }}>
                <div className="flex items-center gap-2 bg-white px-2 py-1 rounded shadow-sm">
                   <Footprints size={20} className="text-orange-400" />
                   <span className="text-[10px] font-bold text-orange-600">步行: 60m/分</span>
                </div>
              </div>
            </div>
            <div className="relative w-full h-16 bg-gray-50 rounded border-b-2 border-gray-300">
              <div className="absolute bottom-1 transition-all duration-[1000ms] ease-linear" 
                   style={{ left: animating ? '85%' : '5%' }}>
                <div className="flex items-center gap-2 bg-white px-2 py-1 rounded shadow-sm border-l-4 border-purple-500">
                   <Zap size={20} className="text-purple-500 fill-purple-200" />
                   <span className="text-[10px] font-bold text-purple-600">平衡车: 120m/分</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 p-4 md:p-8 font-sans text-gray-800">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-orange-200">
        
        {/* Header */}
        <div className="bg-orange-500 p-6 text-white flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2 text-white">
              <Trophy className="text-yellow-300" /> 行程问题大闯关
            </h1>
            <p className="opacity-90">互动式趣味数学课件</p >
          </div>
          <div className="text-xl font-mono bg-orange-600 px-4 py-1 rounded-full border-2 border-orange-400 text-white">
            关卡: {currentLevel + 1} / {levels.length}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-10">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-xl font-bold text-orange-600 mb-2">{levels[currentLevel].title}</h2>
            <div className="inline-block bg-orange-100 text-orange-900 px-6 py-3 rounded-2xl font-black text-xl mb-4 shadow-sm border-2 border-orange-200">
              核心公式：{levels[currentLevel].formula}
            </div>
            <div className="text-gray-600 text-lg leading-relaxed bg-blue-50 p-4 rounded-xl border-l-4 border-blue-400 text-left">
              {levels[currentLevel].description}
            </div>
          </div>

          {/* Animation Container */}
          <div className="mb-8 p-4 bg-white border-2 border-orange-100 rounded-2xl shadow-inner relative">
             <div className="flex justify-between mb-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span>Start 起点</span>
                <span>Finish 终点</span>
             </div>
             {renderAnimation()}
          </div>

          {/* Interaction */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
            <div className="relative flex-1 w-full">
              <input
                type="number"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="算好了吗？在这里输入答案..."
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-100 focus:outline-none text-xl transition-all"
                onKeyDown={(e) => e.key === 'Enter' && answer && checkAnswer()}
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-orange-400 font-bold">
                {levels[currentLevel].unit}
              </span>
            </div>
            <button
              onClick={checkAnswer}
              disabled={!answer}
              className="w-full md:w-auto px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl transition-all shadow-lg active:scale-95 disabled:bg-gray-300 disabled:shadow-none"
            >
              提交答案
            </button>
          </div>

          {/* Result Feedback */}
          {showResult && (
            <div className={`mt-8 p-6 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-300 ${
              isCorrect ? 'bg-green-100 text-green-800 border-2 border-green-200 shadow-sm' : 'bg-red-100 text-red-800 border-2 border-red-200'
            }`}>
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-10 h-10 shrink-0 text-green-600" />
                  <div className="flex-1">
                    <p className="font-bold text-lg">太棒了！计算完全正确！</p >
                    <p className="text-sm opacity-80">记住这个逻辑：{levels[currentLevel].concept}</p >
                  </div>
                  <button 
                    onClick={nextLevel}
                    className="bg-green-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-1 hover:bg-green-700 transition-colors shadow-md"
                  >
                    {currentLevel === levels.length - 1 ? '完成大挑战' : '下一关'} <ChevronRight size={18} />
                  </button>
                </>
              ) : (
                <>
                  <AlertCircle className="w-10 h-10 shrink-0 text-red-600" />
                  <div className="flex-1">
                    <p className="font-bold text-lg">哎呀，再算一算？</p >
                    <p className="text-sm opacity-80">提示：仔细看上面的中文公式，代入数字试试。</p >
                  </div>
                  <button 
                    onClick={resetLevel}
                    className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-1 hover:bg-red-700 transition-colors"
                  >
                    重新计算 <RefreshCcw size={18} />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer / Progress */}
        <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 text-center">
           <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden shadow-inner mb-3">
              <div 
                className="bg-gradient-to-r from-orange-400 to-orange-600 h-full transition-all duration-700 ease-out relative" 
                style={{ width: `${((currentLevel + (isCorrect ? 1 : 0)) / levels.length) * 100}%` }}
              >
                <div className="absolute top-0 right-0 w-2 h-full bg-white opacity-30 animate-pulse text-white"></div>
              </div>
           </div>
           <p className="text-sm text-gray-500 font-medium">
             学好行程问题，走遍天下都不怕！{currentLevel === levels.length - 1 && isCorrect ? '🎉 恭喜通关！' : '加油小朋友！'}
           </p >
        </div>
      </div>
    </div>
  );
};

export default App;