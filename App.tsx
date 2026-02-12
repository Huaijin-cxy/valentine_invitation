
import React, { useState, useEffect, useRef } from 'react';
import { Step } from './types';
import FloatingHearts from './components/FloatingHearts';
import { generateQuirkyReason } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.Welcome);
  const [reason, setReason] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    switch (step) {
      case Step.Welcome: setStep(Step.Opening); break;
      case Step.Opening: setStep(Step.Memories); break;
      case Step.Memories: fetchReason(); setStep(Step.AIPoem); break;
      case Step.AIPoem: setStep(Step.Proposal); break;
      default: break;
    }
  };

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 2500);
  };

  const fetchReason = async () => {
    setIsGenerating(true);
    const result = await generateQuirkyReason("Xinyue", "Felix");
    setReason(result);
    setIsGenerating(false);
  };

  const moveNoButton = () => {
    const x = Math.random() * 250 - 125;
    const y = Math.random() * 250 - 125;
    setNoButtonStyle({
      position: 'absolute',
      left: `calc(50% + ${x}px - 50px)`,
      top: `calc(50% + ${y}px)`,
      transition: 'all 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      zIndex: 50
    });
    setYesButtonScale(prev => prev + 0.15);
  };

  const handleAccept = () => {
    setStep(Step.Accepted);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-gradient-to-br from-rose-100 via-pink-100 to-orange-50">
      <FloatingHearts />
      
      {/* Audio Control */}
      <button 
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 p-3 bg-white/70 rounded-full shadow-lg backdrop-blur-md border border-pink-200"
      >
        {isPlaying ? '🎵' : '🔇'}
      </button>
      <audio 
        ref={audioRef} 
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" 
      />

      <div className="w-full max-w-sm bg-white/90 backdrop-blur-xl rounded-[40px] shadow-[0_20px_50px_rgba(244,114,182,0.3)] p-10 z-10 border-4 border-pink-100 relative overflow-hidden text-center min-h-[460px] flex flex-col justify-center transition-all duration-500">
        
        {step === Step.Welcome && (
          <div className="animate-bounce-slow space-y-6">
            <div className="text-8xl transform hover:rotate-12 transition-transform cursor-pointer">🎁</div>
            <h1 className="text-3xl font-black text-rose-500 tracking-tight">TOP SECRET</h1>
            <p className="text-pink-400 font-bold uppercase text-xs tracking-widest">For Felix's Eyes Only 🕵️‍♂️</p>
            <button 
              onClick={handleNext}
              className="mt-4 px-10 py-4 bg-rose-500 text-white rounded-2xl font-black shadow-[0_10px_0_rgb(225,29,72)] active:shadow-none active:translate-y-[10px] transition-all"
            >
              OPEN IT!
            </button>
          </div>
        )}

        {step === Step.Opening && (
          <div className="space-y-6 animate-pop-in">
            <div className="text-6xl">🤫</div>
            <h2 className="text-2xl font-black text-rose-600">Psst... Felix!</h2>
            <p className="text-gray-600 font-medium leading-relaxed">
              Xinyue has a tiny favor to ask you... but first, we need a <b>Vibe Check</b>.
            </p>
            <button 
              onClick={handleNext}
              className="mt-6 px-8 py-3 bg-pink-400 text-white rounded-full font-bold shadow-lg hover:scale-110 transition-transform"
            >
              Start Vibe Check! ⚡
            </button>
          </div>
        )}

        {step === Step.Memories && (
          <div className="space-y-6 animate-scale-in">
            <div className="relative p-6 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 min-h-[220px] flex flex-col items-center justify-center overflow-hidden">
              {!isScanning && !scanComplete ? (
                <div className="text-center space-y-4">
                  <div className="text-4xl">🧬</div>
                  <p className="text-sm font-bold text-gray-500">Relationship Analysis Tool v1.0</p>
                  <button 
                    onClick={startScan}
                    className="px-6 py-2 bg-black text-white rounded-full text-xs font-black animate-pulse"
                  >
                    SCAN COMPATIBILITY
                  </button>
                </div>
              ) : isScanning ? (
                <div className="w-full space-y-4">
                  <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-rose-500 animate-loading-bar"></div>
                  </div>
                  <div className="text-xs font-mono text-rose-500 animate-pulse">
                    ANALYZING MEMORIES...<br/>
                    CALCULATING CHAOS...<br/>
                    DETECTING SNACK THEFT...
                  </div>
                </div>
              ) : (
                <div className="animate-pop-in space-y-3">
                  <div className="text-5xl">🔥</div>
                  <h4 className="text-lg font-black text-rose-600">SCAN RESULT: IMMACULATE</h4>
                  <div className="text-left text-[10px] font-mono bg-white p-3 rounded-lg shadow-sm border border-rose-100">
                    <div className="flex justify-between"><span>Chemistry:</span> <span className="text-green-500">OVERLOAD</span></div>
                    <div className="flex justify-between"><span>Brain Cells:</span> <span className="text-red-500">SHARED (1)</span></div>
                    <div className="flex justify-between"><span>Vibe:</span> <span className="text-blue-500">UNMATCHED</span></div>
                  </div>
                </div>
              )}
              {isScanning && <div className="absolute inset-0 bg-rose-500/10 animate-scanner-beam"></div>}
            </div>
            
            <button 
              disabled={!scanComplete}
              onClick={handleNext}
              className={`w-full py-4 rounded-2xl font-black shadow-lg transition-all ${scanComplete ? 'bg-gradient-to-r from-rose-400 to-pink-500 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
              Why we MUST date? 🤔
            </button>
          </div>
        )}

        {step === Step.AIPoem && (
          <div className="space-y-6 animate-fade-in">
            <div className="p-8 bg-rose-50 rounded-[30px] border-4 border-dashed border-rose-200 relative overflow-hidden">
              {isGenerating ? (
                <div className="flex flex-col items-center py-4">
                  <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="mt-4 text-rose-400 font-bold animate-pulse">Consulting the Love Oracle...</p>
                </div>
              ) : (
                <div className="text-2xl text-rose-700 font-black leading-tight italic">
                  "{reason}"
                </div>
              )}
            </div>
            <button 
              onClick={handleNext}
              className="px-10 py-4 bg-gray-800 text-white rounded-full font-black text-lg hover:bg-black transition-colors shadow-xl"
            >
              THE BIG QUESTION 🥁
            </button>
          </div>
        )}

        {step === Step.Proposal && (
          <div className="space-y-10 py-4">
            <h3 className="text-4xl font-black text-rose-600 leading-none">BE MY VALENTINE? 💖</h3>
            
            <div className="flex flex-col items-center justify-center min-h-[160px] relative">
              <button 
                onClick={handleAccept}
                style={{ transform: `scale(${yesButtonScale})` }}
                className="z-40 px-12 py-5 bg-rose-500 text-white rounded-full text-2xl font-black shadow-[0_8px_0_rgb(190,18,60)] active:shadow-none active:translate-y-2 transition-all"
              >
                YESSS! ✅
              </button>
              
              <button 
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                onTouchStart={moveNoButton}
                style={noButtonStyle}
                className="mt-8 px-6 py-2 bg-gray-100 text-gray-400 rounded-full text-sm font-bold border-2 border-gray-200 transition-all whitespace-nowrap"
              >
                Nope 🙅‍♂️
              </button>
            </div>
            {yesButtonScale > 1.8 && <p className="text-rose-400 font-black animate-bounce mt-4">Resistance is futile! 😂</p>}
          </div>
        )}

        {step === Step.Accepted && (
          <div className="animate-pop-in space-y-6">
            <div className="text-8xl animate-bounce">🍕</div>
            <h2 className="text-4xl font-black text-rose-600">WOOHOO! 🎉</h2>
            <p className="text-lg text-gray-600 font-bold">
              Best decision ever, Felix!<br/>
              Date is locked in! 🔒
            </p>
            <div className="pt-6">
              <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-xs font-black rotate-3 shadow-sm">
                MEET ME ON FEB 14TH! 💋
              </div>
            </div>
            <p className="mt-8 text-xs text-pink-300 font-bold uppercase tracking-widest">—— Love, Xinyue</p>
          </div>
        )}

      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow { animation: bounce-slow 2s infinite ease-in-out; }
        
        @keyframes popIn { 
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-in { animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }

        @keyframes loadingBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-loading-bar { animation: loadingBar 2.5s linear forwards; }

        @keyframes scannerBeam {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scanner-beam { animation: scannerBeam 1s infinite linear; }
      `}</style>
    </div>
  );
};

export default App;
