// App.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import './index.css';

// Floating Particles & Hearts Background
const FloatingBackground = () => {
  const [elements, setElements] = useState([]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now() + Math.random();
      const left = Math.random() * 100;
      const size = 10 + Math.random() * 25;
      const duration = 4 + Math.random() * 6;
      const delay = Math.random() * 2;
      const icons = ['✨', '⭐', '💫', '🌟', '🎀', '💝', '💜', '🌸'];
      const icon = icons[Math.floor(Math.random() * icons.length)];
      setElements(prev => [...prev, { id, left, size, duration, delay, icon }]);
      setTimeout(() => {
        setElements(prev => prev.filter(el => el.id !== id));
      }, duration * 1000);
    }, 400);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map(el => (
        <div
          key={el.id}
          className="absolute animate-float-up"
          style={{
            left: `${el.left}%`,
            bottom: '-50px',
            fontSize: `${el.size}px`,
            animationDuration: `${el.duration}s`,
            animationDelay: `${el.delay}s`,
          }}
        >
          {el.icon}
        </div>
      ))}
    </div>
  );
};

// Music Toggle
const MusicToggle = ({ isPlaying, toggle }) => {
  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 bg-purple-600/80 backdrop-blur-md p-3.5 rounded-full shadow-lg hover:scale-110 transition-all duration-300 border border-purple-300/50"
      aria-label="Toggle Music"
    >
      {isPlaying ? (
        <i className="fas fa-music text-purple-200 text-xl"></i>
      ) : (
        <i className="fas fa-volume-mute text-gray-300 text-xl"></i>
      )}
    </button>
  );
};

// Hero Section
const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Happy Birthday Ritika! 🎂";
  const [showCursor, setShowCursor] = useState(true);
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    const cursorInterval = setInterval(() => setShowCursor(prev => !prev), 500);
    return () => clearInterval(cursorInterval);
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-5 py-20 text-center">
      <div className="glass-card p-6 md:p-10 rounded-3xl shadow-2xl max-w-4xl mx-auto animate-fade-up">
        {/* Photo Frame */}
        <div className="relative inline-block mb-8 group">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 blur-2xl opacity-60 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
          <div className="relative w-36 h-36 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-purple-400 shadow-2xl group-hover:scale-105 transition-transform duration-500 cursor-pointer">
            <img 
              src="/ritika.jpeg" 
              alt="Ritika" 
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = 'https://placehold.co/500x500/7c3aed/f3e8ff?text=Ritika+🎀'; }}
            />
          </div>
        </div>
        
        <h1 className="hero-title text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-300 bg-clip-text text-transparent">
            {displayText}
          </span>
          <span className={`inline-block w-1 h-8 md:h-12 bg-purple-400 ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}></span>
        </h1>
        
        <p className="hero-subtitle text-purple-200 text-base sm:text-lg md:text-xl mb-5 font-medium">
          A little surprise made by your favorite person 🎀
        </p>
        
        <div className="flex justify-center gap-3 flex-wrap">
          <span className="px-4 py-2 bg-purple-500/20 rounded-full text-purple-200 text-sm backdrop-blur-sm border border-purple-400/30 animate-glow-pulse">
            💌 Best friends forever! 💌
          </span>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' })}>
          <i className="fas fa-chevron-down text-purple-400 text-2xl"></i>
        </div>
      </div>
    </div>
  );
};

// Memories Section - Bestie Edition
const Memories = () => {
  const memories = [
    { emoji: "😂", title: "Crazy Laughs", desc: "All those times we couldn't stop laughing 💜", color: "from-purple-400/20" },
    { emoji: "📱", title: "Late Night Chats", desc: "3AM talks about everything & nothing ✨", color: "from-pink-400/20" },
    { emoji: "🍕", title: "Foodie Dates", desc: "Pizza, pasta & endless gossip 🍕", color: "from-purple-500/20" },
    { emoji: "🎬", title: "Movie Marathons", desc: "Judging characters together 🍿", color: "from-pink-500/20" }
  ];
  
  return (
    <section id="memories" className="py-16 md:py-24 px-5 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">✨ Bestie Moments ✨</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {memories.map((mem, idx) => (
            <div 
              key={idx} 
              className="glass-card p-6 rounded-2xl text-center hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 border border-purple-500/30 animate-fade-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="text-5xl mb-3 animate-bounce-slow">{mem.emoji}</div>
              <h3 className="text-xl font-bold text-purple-300 mb-2">{mem.title}</h3>
              <p className="text-gray-300 text-sm">{mem.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Wish Section - Best Friend Wishes
const WishSection = () => {
  const wishes = [
    "To my favorite human - you deserve the world! 🌎",
    "Thanks for being the best bestie ever! 💜",
    "Life is better with a friend like you ✨",
    "Here's to more crazy adventures together! 🎉"
  ];
  
  return (
    <section className="py-16 md:py-24 px-5 bg-gradient-to-br from-gray-900 via-purple-950/30 to-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-12">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Birthday Wishes 🎀</span>
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {wishes.map((wish, i) => (
            <div 
              key={i} 
              className="glass-card p-5 rounded-xl border-l-4 border-purple-500 hover:translate-x-2 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <p className="text-purple-100 text-base md:text-lg">💜 {wish} 💜</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Friendship Meter (instead of Love Meter)
const FriendshipMeter = () => {
  const [friendshipPercent, setFriendshipPercent] = useState(0);
  const [showMeter, setShowMeter] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const handleSurprise = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setShowMeter(true);
    let percent = 0;
    const interval = setInterval(() => {
      percent += Math.floor(Math.random() * 12) + 1;
      if (percent >= 100) {
        percent = 100;
        clearInterval(interval);
        setIsAnimating(false);
      }
      setFriendshipPercent(percent);
    }, 60);
    setTimeout(() => {
      clearInterval(interval);
      setFriendshipPercent(100);
      setIsAnimating(false);
    }, 1200);
  };
  
  return (
    <div className="flex flex-col items-center my-8 px-5">
      {!showMeter ? (
        <button 
          onClick={handleSurprise} 
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 transform hover:scale-105 text-base md:text-lg animate-glow-pulse"
        >
          💜 Bestie Meter 💜
        </button>
      ) : (
        <div className="w-full max-w-md animate-fade-up">
          <div className="bg-black/60 rounded-full h-7 overflow-hidden backdrop-blur-sm border border-purple-500/50">
            <div 
              className="bg-gradient-to-r from-purple-400 to-pink-500 h-full flex items-center justify-end pr-3 text-white text-xs md:text-sm font-bold transition-all duration-100"
              style={{ width: `${friendshipPercent}%` }}
            >
              {friendshipPercent}% 💜
            </div>
          </div>
          {friendshipPercent === 100 && (
            <p className="mt-3 text-purple-400 font-bold text-lg animate-pulse">Besties Forever & Always! 👯‍♀️✨</p>
          )}
        </div>
      )}
    </div>
  );
};

// Pookie Modal / Quiz (Bestie Version)
const PookieModal = ({ isOpen, onClose, onComplete }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ q1: '', q2: '', q3: '' });
  const [inputValue, setInputValue] = useState('');
  const questions = [
    { id: 'q1', text: "What's our favorite thing to do together? 🎉", placeholder: 'e.g., Shopping, Movies, Chilling...' },
    { id: 'q2', text: "What's my nickname for you? 💜", placeholder: 'Tell me!' },
    { id: 'q3', text: "Who is the best bestie in the world? 👯‍♀️", placeholder: 'Obviously me? 😂' }
  ];
  
  const handleAnswer = () => {
    if (!inputValue.trim()) return;
    const newAnswers = { ...answers, [questions[step].id]: inputValue };
    setAnswers(newAnswers);
    if (step < 2) {
      setStep(step + 1);
      setInputValue('');
    } else {
      onComplete(newAnswers);
      onClose();
      setStep(0);
      setAnswers({ q1: '', q2: '', q3: '' });
      setInputValue('');
    }
  };
  
  const handleClose = () => {
    onClose();
    setStep(0);
    setAnswers({ q1: '', q2: '', q3: '' });
    setInputValue('');
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card rounded-2xl max-w-md w-full p-6 border border-purple-500/50 animate-bounce-in">
        <div className="text-right">
          <button onClick={handleClose} className="text-gray-400 hover:text-purple-400 text-2xl transition">&times;</button>
        </div>
        <div className="text-center mb-4">
          <i className="fas fa-crown text-purple-400 text-4xl animate-pulse"></i>
          <h3 className="text-2xl md:text-3xl font-bold text-purple-400 mt-2">Bestie Quiz! 👯‍♀️</h3>
          <p className="text-sm text-gray-400 mt-1">Let's see how well you know me!</p>
        </div>
        <div className="my-6">
          <p className="text-lg font-semibold text-purple-300">{questions[step].text}</p>
          <input 
            type="text" 
            className="w-full mt-3 p-3 border border-purple-500/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-black/60 text-white placeholder-gray-500"
            placeholder={questions[step].placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            autoFocus
            onKeyPress={(e) => { if(e.key === 'Enter') handleAnswer(); }}
          />
        </div>
        <button 
          onClick={handleAnswer}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
        >
          {step === 2 ? 'Finish 🎉' : 'Next →'}
        </button>
      </div>
    </div>
  );
};

// Success Modal
const SuccessModal = ({ show, onClose }) => {
  useEffect(() => {
    if (show) {
      confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 }, colors: ['#a855f7', '#ec4899', '#d8b4fe', '#f0abfc'] });
      confetti({ particleCount: 150, spread: 120, origin: { y: 0.5, x: 0.3 }, startVelocity: 20 });
      confetti({ particleCount: 150, spread: 120, origin: { y: 0.5, x: 0.7 }, startVelocity: 20 });
      
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 880;
      gainNode.gain.value = 0.25;
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 1.2);
      oscillator.stop(audioContext.currentTime + 1);
      setTimeout(() => audioContext.close().catch(()=>{}), 1300);
    }
  }, [show]);
  
  if (!show) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card rounded-2xl max-w-sm w-full p-8 text-center border-4 border-purple-500 animate-bounce-in">
        <div className="text-6xl mb-3 animate-bounce">👯‍♀️💜✨</div>
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">You're the BESTEST! 💜</h2>
        <p className="text-purple-300 my-3 text-lg">I'm so lucky to have you, Ritika! 🎀</p>
        <button onClick={onClose} className="mt-4 px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:scale-105 transition-all duration-300 font-bold">Love you bestie! 💜</button>
      </div>
    </div>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-10 text-center border-t border-purple-500/30 bg-black/50 backdrop-blur-sm">
      <p className="text-gray-300">
        Made with <i className="fas fa-heart text-purple-400 animate-pulse"></i> for my Bestie Ritika 💜
      </p>
      <p className="text-sm mt-2 text-purple-400/80">✨ Best friends forever & always ✨</p>
      <p className="text-xs text-gray-500 mt-3">You're not just a friend, you're family 💜</p>
    </footer>
  );
};

// Main App
function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showPookieModal, setShowPookieModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const audioRef = useRef(null);
  const [audioInitialized, setAudioInitialized] = useState(false);
  
  useEffect(() => {
    const audio = new Audio('/music.mp3');
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);
  
  const toggleMusic = useCallback(() => {
    if (!audioRef.current) return;
    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.log("User interaction needed"));
      setIsMusicPlaying(true);
    }
  }, [isMusicPlaying]);
  
  const enableAudioOnInteraction = useCallback(() => {
    if (audioRef.current && !audioInitialized && !isMusicPlaying) {
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
        setAudioInitialized(true);
      }).catch(() => {});
    }
  }, [audioInitialized, isMusicPlaying]);
  
  useEffect(() => {
    window.addEventListener('click', enableAudioOnInteraction);
    window.addEventListener('touchstart', enableAudioOnInteraction);
    return () => {
      window.removeEventListener('click', enableAudioOnInteraction);
      window.removeEventListener('touchstart', enableAudioOnInteraction);
    };
  }, [enableAudioOnInteraction]);
  
  const handlePookieComplete = () => {
    setShowSuccess(true);
    confetti({ particleCount: 300, spread: 140, origin: { y: 0.5 }, colors: ['#a855f7', '#ec4899', '#d8b4fe', '#f0abfc'] });
  };
  
  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-gray-950 via-purple-950/20 to-gray-950 min-h-screen">
      <FloatingBackground />
      <MusicToggle isPlaying={isMusicPlaying} toggle={toggleMusic} />
      
      <nav className="fixed top-0 w-full z-40 bg-black/70 backdrop-blur-md shadow-lg py-3 px-5 flex justify-between items-center border-b border-purple-500/30">
        <span className="font-playfair text-lg md:text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          🎀 Ritika's Birthday Bash 🎀
        </span>
        <button 
          onClick={() => setShowPookieModal(true)} 
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 md:px-5 py-1.5 rounded-full text-sm font-bold shadow-md transition-all duration-300 hover:scale-105 flex items-center gap-1"
        >
          <i className="fas fa-star"></i> Bestie Quiz! 💜
        </button>
      </nav>
      
      <main className="pt-16">
        <Hero />
        <Memories />
        <WishSection />
        
        <div className="text-center py-4">
          <div className="inline-block glass-card rounded-full px-6 py-3">
            <p className="text-purple-300 font-semibold text-base md:text-lg">💜 Thanks for being my rock, bestie! 💜</p>
          </div>
          <FriendshipMeter />
        </div>
        
        <Footer />
      </main>
      
      <PookieModal 
        isOpen={showPookieModal} 
        onClose={() => setShowPookieModal(false)} 
        onComplete={handlePookieComplete}
      />
      
      <SuccessModal show={showSuccess} onClose={() => setShowSuccess(false)} />
      
      <style>{`
        @keyframes float-up {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.8; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        .animate-float-up {
          animation: float-up linear forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; backdrop-filter: blur(0); }
          to { opacity: 1; backdrop-filter: blur(4px); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        @keyframes bounce-in {
          0% { transform: scale(0.7); opacity: 0; }
          80% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounce-in {
          animation: bounce-in 0.4s cubic-bezier(0.34, 1.2, 0.64, 1);
        }
        @keyframes fade-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fade-up 0.8s ease forwards;
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 5px rgba(168, 85, 247, 0.3); border-color: rgba(168, 85, 247, 0.3); }
          50% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.6); border-color: rgba(168, 85, 247, 0.8); }
        }
        .animate-glow-pulse {
          animation: glow-pulse 2s infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .glass-card {
          background: rgba(0, 0, 0, 0.55);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(168, 85, 247, 0.25);
        }
        .hero-title {
          line-height: 1.2;
        }
        @media (max-width: 640px) {
          .hero-title {
            font-size: 2.2rem !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;