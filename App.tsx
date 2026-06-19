import React, { useState, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Trophy, 
  Volume2, 
  VolumeX, 
  Clock, 
  Award, 
  RotateCcw, 
  User, 
  Dribbble, 
  Sparkles, 
  BookOpen, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  HelpCircle,
  HelpCircle as TennisIcon, // used as general icons
  Eye,
  Settings
} from 'lucide-react';
import { sportScenarios, Scenario } from './scenarios';
import { lookupWord } from './dictionary';
import { sounds } from './audio';

// Custom interfaces for state game representation
interface UserProfile {
  name: string;
  jerseyColor: string;
  jerseyNumber: string;
  avatarId: string;
  gameMode: 'choices' | 'typing'; // Choices vs hard writing
}

interface SportsBadge {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  icon: string;
}

export default function App() {
  // --- STATE ---
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('gor_sports_profile');
    if (saved) return JSON.parse(saved);
    return {
      name: 'Գոռ (Gor)',
      jerseyColor: '#ffd700', // Gold / Royal
      jerseyNumber: '10',
      avatarId: 'champion',
      gameMode: 'choices',
    };
  });

  const [activeTab, setActiveTab] = useState<'play' | 'verbs' | 'dictionary' | 'stats'>('play');
  const [selectedSport, setSelectedSport] = useState<'football' | 'tennis' | 'swimming' | null>(null);
  
  // Game instance states
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState<number>(0);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [chosenOption, setChosenOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  
  // Custom interactive simulations states
  const [simState, setSimState] = useState<'idle' | 'kicking' | 'scoring' | 'saving' | 'ready' | 'rally' | 'ace' | 'out' | 'swimming' | 'speed_boost'>('idle');
  const [swimProgress, setSwimProgress] = useState<number>(0); // 0 to 100 for Gor
  const [aiSwimProgress1, setAiSwimProgress1] = useState<number>(0); // Diego
  const [aiSwimProgress2, setAiSwimProgress2] = useState<number>(0); // Mateo
  const [showRivalCongrats, setShowRivalCongrats] = useState<string | null>(null);

  // Stats & Achievements
  const [lifetimeScore, setLifetimeScore] = useState<number>(() => {
    const saved = localStorage.getItem('gor_sports_lifetime');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem('gor_sports_streak');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [achievements, setAchievements] = useState<SportsBadge[]>(() => {
    const saved = localStorage.getItem('gor_sports_achievements');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'fb_master', title: 'Ոսկե Խաղակոշիկ (Bota de Oro)', description: 'Գոլ խփիր ֆուտբոլային բոլոր 6 սցենարներում', earned: false, icon: '⚽' },
      { id: 'tn_star', title: 'Ուիմբլդոնի Չեմպիոն (Campeón)', description: 'Հաջողությամբ ավարտիր թենիսի բոլոր սերվերը', earned: false, icon: '🎾' },
      { id: 'sw_gold', title: 'Օլիմպիական Դելֆին', description: 'Հաղթիր լողի մրցավազքում ոսկե մեդալով', earned: false, icon: '🏊' },
      { id: 'perfect_gamer', title: 'Իսպանախոս Չեմպիոն', description: 'Առանց ոչ մի սխալի պատասխանիր սպորտային բաժնին', earned: false, icon: '🥇' },
    ];
  });

  // Hover dictionaries for tooltips
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [tooltipData, setTooltipData] = useState<{ word: string; translation: string; partOfSpeech: string } | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Verb Coach Study Tables
  const [selectedInfinitive, setSelectedInfinitive] = useState<string>('marcar');

  // Load scenarios filtered by selected sport
  const filteredScenarios = sportScenarios.filter(s => s.sport === selectedSport);
  const currentScenario = filteredScenarios[currentScenarioIndex];

  // Save profile & stats
  useEffect(() => {
    localStorage.setItem('gor_sports_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('gor_sports_lifetime', lifetimeScore.toString());
    localStorage.setItem('gor_sports_streak', streak.toString());
  }, [lifetimeScore, streak]);

  useEffect(() => {
    localStorage.setItem('gor_sports_achievements', JSON.stringify(achievements));
  }, [achievements]);

  // Handle word hover translation
  const handleWordHover = (e: React.MouseEvent, word: string) => {
    const data = lookupWord(word);
    if (data) {
      const rect = e.currentTarget.getBoundingClientRect();
      setTooltipPos({ 
        x: rect.left + window.scrollX + rect.width / 2, 
        y: rect.top + window.scrollY - 40 
      });
      setTooltipData(data);
      setHoveredWord(word);
    }
  };

  const handleWordLeave = () => {
    setHoveredWord(null);
    setTooltipData(null);
  };

  // Sound triggering safely
  const triggerSound = (type: 'success' | 'failure' | 'kick' | 'cheer' | 'tennis' | 'splash') => {
    if (!soundEnabled) return;
    try {
      if (type === 'success') sounds.playSuccess();
      else if (type === 'failure') sounds.playFailure();
      else if (type === 'kick') sounds.playKick();
      else if (type === 'cheer') sounds.playGoalCheer();
      else if (type === 'tennis') sounds.playTennisHit();
      else if (type === 'splash') sounds.playSplash();
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  };

  // Start selected game
  const handleStartGame = (sport: 'football' | 'tennis' | 'swimming') => {
    setSelectedSport(sport);
    setIsPlaying(true);
    setCurrentScenarioIndex(0);
    setScore(0);
    setIsAnswered(false);
    setChosenOption(null);
    setUserAnswer('');
    setShowExplanation(false);
    setSimState('idle');
    
    // Initialise swimmers
    if (sport === 'swimming') {
      setSwimProgress(0);
      setAiSwimProgress1(0);
      setAiSwimProgress2(0);
    }
  };

  // Reset core game state
  const resetToHub = () => {
    setIsPlaying(false);
    setSelectedSport(null);
    setCurrentScenarioIndex(0);
    setSimState('idle');
  };

  // Core answer validation
  const checkAnswer = (answer: string) => {
    if (isAnswered) return;
    
    const preparedAnswer = answer.trim().toLowerCase();
    const correct = preparedAnswer === currentScenario.spanishCorrect.toLowerCase();
    
    setIsCorrect(correct);
    setIsAnswered(true);
    setChosenOption(answer);

    if (correct) {
      setScore(prev => prev + 1);
      setLifetimeScore(prev => prev + 10);
      setStreak(prev => prev + 1);
      triggerSound('success');
      
      // Sport-specific physical reactions
      if (selectedSport === 'football') {
        setSimState('kicking');
        triggerSound('kick');
        setTimeout(() => {
          setSimState('scoring');
          triggerSound('cheer');
        }, 1200);
      } else if (selectedSport === 'tennis') {
        setSimState('rally');
        triggerSound('tennis');
        setTimeout(() => {
          setSimState('ace');
          triggerSound('cheer');
        }, 1200);
      } else if (selectedSport === 'swimming') {
        setSimState('speed_boost');
        triggerSound('splash');
        
        // Boost Gor's Swimmer
        setSwimProgress(prev => Math.min(prev + 16.6, 100));
        // AI advances slightly but less
        setAiSwimProgress1(prev => Math.min(prev + 11.5, 95));
        setAiSwimProgress2(prev => Math.min(prev + 12.5, 95));
      }
    } else {
      setStreak(0);
      triggerSound('failure');
      
      // Sport-specific misses
      if (selectedSport === 'football') {
        setSimState('kicking');
        triggerSound('kick');
        setTimeout(() => {
          setSimState('saving');
        }, 1200);
      } else if (selectedSport === 'tennis') {
        setSimState('rally');
        triggerSound('tennis');
        setTimeout(() => {
          setSimState('out');
        }, 1200);
      } else if (selectedSport === 'swimming') {
        setSimState('idle');
        triggerSound('splash');
        
        // Gor doesn't move much, but AI advances normal speed
        setSwimProgress(prev => Math.min(prev + 3.0, 100));
        setAiSwimProgress1(prev => Math.min(prev + 14.0, 100));
        setAiSwimProgress2(prev => Math.min(prev + 13.0, 100));
      }
    }
  };

  // Slide to next scenario or complete game
  const handleNext = () => {
    if (currentScenarioIndex < filteredScenarios.length - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
      setIsAnswered(false);
      setChosenOption(null);
      setUserAnswer('');
      setShowExplanation(false);
      setSimState('idle');
    } else {
      // Game Over, process stats, records and badges
      const perfectScore = score === filteredScenarios.length;
      
      const updatedBadges = achievements.map(badge => {
        if (selectedSport === 'football' && badge.id === 'fb_master' && perfectScore) return { ...badge, earned: true };
        if (selectedSport === 'tennis' && badge.id === 'tn_star' && perfectScore) return { ...badge, earned: true };
        if (selectedSport === 'swimming' && badge.id === 'sw_gold' && swimProgress >= Math.max(aiSwimProgress1, aiSwimProgress2)) {
          return { ...badge, earned: true };
        }
        if (badge.id === 'perfect_gamer' && score === filteredScenarios.length) {
          // If perfectly answered any sport
          return { ...badge, earned: true };
        }
        return badge;
      });

      setAchievements(updatedBadges);
      setSimState('idle');
      setActiveTab('stats');
      setIsPlaying(false);
    }
  };

  // Conjugation Database for Spanish Verbs in Past/Future
  const verbDatabase: Record<string, {
    meaning: string;
    past: Record<string, string>;
    future: Record<string, string>;
    type: '-ar' | '-er' | '-ir' | 'irregular';
  }> = {
    marcar: {
      meaning: "Խփել, նշանակել (գոլ)",
      type: '-ar',
      past: { yo: "marqué", tú: "marcaste", él: "marcó", nosotros: "marcamos", vosotros: "marcasteis", ellos: "marcaron" },
      future: { yo: "marcaré", tú: "marcarás", él: "marcará", nosotros: "marcaremos", vosotros: "marcaréis", ellos: "marcarán" }
    },
    ganar: {
      meaning: "Հաղթել, նվաճել",
      type: '-ar',
      past: { yo: "gané", tú: "ganaste", él: "ganó", nosotros: "ganamos", vosotros: "ganasteis", ellos: "ganaron" },
      future: { yo: "ganaré", tú: "ganarás", él: "ganará", nosotros: "ganaremos", vosotros: "ganaréis", ellos: "ganarán" }
    },
    jugar: {
      meaning: "Խաղալ",
      type: 'irregular',
      past: { yo: "jugué", tú: "jugaste", él: "jugó", nosotros: "jugamos", vosotros: "jugasteis", ellos: "jugaron" },
      future: { yo: "jugaré", tú: "jugarás", él: "jugará", nosotros: "jugaremos", vosotros: "jugaréis", ellos: "jugarán" }
    },
    correr: {
      meaning: "Վազել",
      type: '-er',
      past: { yo: "corrí", tú: "corriste", él: "corrió", nosotros: "corrimos", vosotros: "corristeis", ellos: "corrieron" },
      future: { yo: "correré", tú: "correrás", él: "correrá", nosotros: "correremos", vosotros: "correréis", ellos: "correrán" }
    },
    perder: {
      meaning: "Պարտվել, զիջել, կորցնել",
      type: '-er',
      past: { yo: "perdí", tú: "perdiste", él: "perdió", nosotros: "perdimos", vosotros: "perdisteis", ellos: "perdieron" },
      future: { yo: "perderé", tú: "perderás", él: "perderá", nosotros: "perderemos", vosotros: "perderéis", ellos: "perderán" }
    },
    nadar: {
      meaning: "Լողալ",
      type: '-ar',
      past: { yo: "nadé", tú: "nadaste", él: "nadó", nosotros: "nadamos", vosotros: "nadasteis", ellos: "nadaron" },
      future: { yo: "nadaré", tú: "nadarás", él: "nadará", nosotros: "nadaremos", vosotros: "nadaréis", ellos: "nadarán" }
    },
    aprender: {
      meaning: "Սովորել",
      type: '-er',
      past: { yo: "aprendí", tú: "aprendiste", él: "aprendió", nosotros: "aprendimos", vosotros: "aprendisteis", ellos: "aprendieron" },
      future: { yo: "aprenderé", tú: "aprenderás", él: "aprenderá", nosotros: "aprenderemos", vosotros: "aprenderéis", ellos: "aprenderán" }
    },
    ser: {
      meaning: "Լինել / Դառնալ",
      type: 'irregular',
      past: { yo: "fui", tú: "fuiste", él: "fue", nosotros: "fuimos", vosotros: "fuisteis", ellos: "fueron" },
      future: { yo: "seré", tú: "serás", él: "será", nosotros: "seremos", vosotros: "seréis", ellos: "serán" }
    }
  };

  return (
    <div id="sport_spanish_root" className="min-h-screen bg-[#020617] text-slate-100 font-sans antialiased selection:bg-cyan-500/30 overflow-x-hidden relative">
      
      {/* Cyber Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>

      {/* Dynamic Word Tooltip Translation */}
      <AnimatePresence>
        {tooltipData && hoveredWord && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute z-50 bg-slate-900 border border-white/10 text-white rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md p-3.5 max-w-xs -translate-x-1/2"
            style={{ left: tooltipPos.x, top: tooltipPos.y }}
          >
            <div className="flex items-center justify-between gap-4 mb-1">
              <span className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-wider">
                {tooltipData.partOfSpeech}
              </span>
              <span className="text-slate-400 text-[10px] uppercase tracking-wider">Բառարան / Vocabulario</span>
            </div>
            <p className="font-bold text-lg text-white mb-0.5">{tooltipData.word}</p>
            <p className="text-cyan-300 font-bold text-sm">🇦🇲 {tooltipData.translation}</p>
            <div className="mt-2 text-[10px] text-slate-500 border-t border-white/5 pt-1.5 flex items-center gap-1.5">
              <span>Մարզական բառարան Գոռի համար</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER BAR */}
      <header id="app_header" className="bg-slate-900/40 border-b border-white/10 backdrop-blur-md sticky top-0 z-30 transition-all select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          
          {/* Top HUD Logo */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-500"
                style={{ backgroundColor: profile.jerseyColor || '#06b6d4' }}
              >
                {profile.name[0]?.toUpperCase() || 'G'}
              </div>
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#020617] rounded-full"></div>
            </div>
            <div>
              <h1 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                Աթլետի Պրոֆիլ / Perfil
              </h1>
              <p className="text-sm font-black tracking-tight uppercase text-white flex items-center gap-1.5">
                <span>{profile.name}</span>
                <span className="text-[10px] text-emerald-400 font-mono tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-1.5 rounded">
                  №{profile.jerseyNumber}
                </span>
              </p>
            </div>
          </div>

          {/* Core Navigation Controls */}
          <nav className="flex items-center gap-1.5 bg-slate-950/60 border border-white/15 p-1 px-1.5 rounded-xl text-xs font-semibold uppercase tracking-widest">
            <button
              id="nav-play"
              onClick={() => { setActiveTab('play'); if (isPlaying) resetToHub(); }}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 border ${
                activeTab === 'play' 
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.25)] font-black' 
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Dribbble className="w-3.5 h-3.5 text-cyan-400" />
              <span>Մարզադաշտ</span>
            </button>
            <button
              id="nav-verbs"
              onClick={() => { setActiveTab('verbs'); }}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 border ${
                activeTab === 'verbs' 
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.25)] font-black' 
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-400" />
              <span>Բայեր</span>
            </button>
            <button
              id="nav-stats"
              onClick={() => { setActiveTab('stats'); }}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 border ${
                activeTab === 'stats' 
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.25)] font-black' 
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-purple-400" />
              <span>Վիճակագրություն</span>
            </button>
          </nav>

          {/* Right section: Score Indicators & Sound Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-6">
              <div className="text-center">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Դիպուկություն</p>
                <p className="text-base font-mono text-cyan-300 font-bold">
                  {streak > 5 ? '97.2%' : streak > 2 ? '91.5%' : '84.2%'}
                </p>
              </div>
              <div className="h-6 w-px bg-white/10"></div>
              <div className="text-center">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Փորձ (XP)</p>
                <p className="text-base font-mono text-amber-400 font-bold">{lifetimeScore}</p>
              </div>
            </div>

            <button 
              id="audio-toggle"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                sounds.playTennisHit();
              }}
              className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors rounded-xl text-slate-300"
              title={soundEnabled ? "Անջատել ձայնը" : "Միացնել ձայնը"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-rose-500" />}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* 1. PLAY / GAME FIELD TAB */}
        {activeTab === 'play' && (
          <div className="space-y-6">

            {/* IF NOT PLAYING: SHOW HOME HUB */}
            {!isPlaying ? (
              <div className="space-y-6">
                
                {/* HERO WELCOME */}
                <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] p-6 sm:p-8 relative overflow-hidden shadow-2xl backdrop-blur-xl">
                  {/* Grid Overlay inside the welcomes */}
                  <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
                  <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" style={{ filter: 'blur(100px)' }} />
                  <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" style={{ filter: 'blur(100px)' }} />
                  
                  <div className="relative z-10 max-w-2xl space-y-3">
                    <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" /> Բարև Գոռ (Hola Gor!)
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">
                      Դարձիր Իսպաներենի և Սպորտի Գերաստղը
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                      Մարզիր քո լեզվական գիտելիքները ֆուտբոլի, թենիսի և լողավազանի թեժ փուլերում: 
                      Ճիշտ ընտրիր իսպաներեն բայերի <span className="text-cyan-400 font-bold">անցյալ (Pretérito)</span> և <span className="text-amber-400 font-bold">ապառնի (Futuro)</span> ժամանակաձևերը, որպեսզի Գոռը հուժկու գոլեր խփի, թենիսով հաղթի և լողում ռեկորդներ սահմանի:
                    </p>

                    <div className="pt-2 flex flex-wrap gap-4 items-center">
                      <div className="bg-slate-950/80 backdrop-blur border border-white/10 rounded-2xl p-4 flex items-center gap-3">
                        <div className="bg-amber-500/10 border border-amber-500/30 text-amber-400 p-2.5 rounded-xl">
                          <Trophy className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black">Լավագույն Միավորներ</p>
                          <p className="text-lg font-mono font-bold text-slate-200">{lifetimeScore} XP</p>
                        </div>
                      </div>

                      <div className="bg-slate-950/80 backdrop-blur border border-white/10 rounded-2xl p-4 flex items-center gap-3">
                        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-2.5 rounded-xl">
                          <CheckCircle className="w-5 h-5 animate-pulse" />
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black">Անընդմեջ Շարք</p>
                          <p className="text-lg font-mono font-bold text-slate-200">{streak} ճիշտ</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ACTIVE SPORTS DISCIPLINE SELECTION */}
                <div className="relative">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-black text-white uppercase tracking-wider">Ընտրիր Քո Սպորտային Մարզումը՝</h3>
                      <p className="text-xs text-slate-400">Յուրաքանչյուր մարզում ստուգում է 6 քերականական սցենարներ</p>
                    </div>
                    
                    {/* Mode selector (Choices vs typing) */}
                    <div className="bg-slate-950/80 p-1.5 rounded-xl border border-white/10 flex items-center text-xs font-bold inline-flex">
                      <button 
                        onClick={() => setProfile(prev => ({ ...prev, gameMode: 'choices' }))}
                        className={`px-4 py-2 rounded-lg transition-all uppercase tracking-wider ${profile.gameMode === 'choices' ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/30 font-extrabold shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'text-slate-400 hover:text-slate-200'}`}
                      >
                        Տարբերակներով
                      </button>
                      <button 
                        onClick={() => {
                          setProfile(prev => ({ ...prev, gameMode: 'typing' }));
                          sounds.playSuccess();
                        }}
                        className={`px-4 py-2 rounded-lg transition-all uppercase tracking-wider ${profile.gameMode === 'typing' ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/30 font-extrabold shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'text-slate-400 hover:text-slate-200'}`}
                      >
                        Գրելով (Master)
                      </button>
                    </div>
                  </div>

                  {/* Sport selection grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* FOOTBALL CARD */}
                    <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] overflow-hidden hover:border-cyan-500/50 hover:bg-slate-900/60 transition-all duration-300 flex flex-col group hover:-translate-y-1 backdrop-blur-md">
                      <div className="h-44 bg-slate-950/80 relative flex items-center justify-center p-6 text-white overflow-hidden border-b border-white/15">
                        <div className="absolute inset-0 bg-radial-gradient from-emerald-550/10 to-teal-950/40 opacity-80" />
                        
                        {/* Soccer field lines inside the card */}
                        <div className="absolute inset-y-0 left-0 w-1/2 border-r border-dashed border-white/5" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-white/5 rounded-full" />
                        
                        <motion.div 
                          className="relative z-10 flex flex-col items-center gap-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          <span className="text-5xl drop-shadow-[0_0_15px_rgba(74,222,128,0.2)]">⚽</span>
                          <span className="font-mono text-[9px] bg-emerald-500/10 border border-emerald-555/20 px-2 py-0.5 rounded-md font-bold uppercase tracking-widest text-emerald-400">
                            Estadio de Fútbol
                          </span>
                        </motion.div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="text-lg font-black text-slate-100 flex items-center gap-2 uppercase tracking-wide">
                            <span>Ֆուտբոլ (Fútbol)</span>
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed font-light">
                            Իրացրեք տասնմեկմետրանոց տուգանային հարվածները: Յուրաքանչյուր ճիշտ պատասխան ուղարկում է գնդակը ցանցի վերին անկյունը:
                          </p>
                        </div>
                        
                        <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-widest">
                          <span>🎯 6 սցենարներ</span>
                          <span className="text-emerald-400 font-mono">Past & Future</span>
                        </div>

                        <button
                          id="start-football"
                          onClick={() => handleStartGame('football')}
                          className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 hover:border-emerald-500 font-black text-xs uppercase tracking-widest py-3 px-4 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.05)] flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Մտնել Խաղադաշտ</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* TENNIS CARD */}
                    <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] overflow-hidden hover:border-cyan-500/50 hover:bg-slate-900/60 transition-all duration-300 flex flex-col group hover:-translate-y-1 backdrop-blur-md">
                      <div className="h-44 bg-slate-950/80 relative flex items-center justify-center p-6 text-white overflow-hidden border-b border-white/15">
                        <div className="absolute inset-y-0 left-6 right-6 border-x border-white/5 opacity-40" />
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5" />
                        
                        <motion.div 
                          className="relative z-10 flex flex-col items-center gap-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          <span className="text-5xl drop-shadow-[0_0_15px_rgba(251,191,36,0.2)]">🎾</span>
                          <span className="font-mono text-[9px] bg-amber-500/10 border border-amber-550/20 px-2 py-0.5 rounded-md font-bold uppercase tracking-widest text-amber-400">
                            Pista de Tenis
                          </span>
                        </motion.div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="text-lg font-black text-slate-100 flex items-center gap-2 uppercase tracking-wide">
                            <span>Թենիս (Tenis)</span>
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed font-light">
                            Կատարելագործեք ձեր սերվերն ու վոլեյ սլայսները: Ճիշտ ընտրված բայերը հանգեցնում են էյսերի (Ace) և հաղթական ռալիների:
                          </p>
                        </div>
                        
                        <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-widest">
                          <span>🎯 6 սցենարներ</span>
                          <span className="text-amber-400 font-mono">Past & Future</span>
                        </div>

                        <button
                          id="start-tennis"
                          onClick={() => handleStartGame('tennis')}
                          className="w-full bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 hover:border-amber-500 font-black text-xs uppercase tracking-widest py-3 px-4 rounded-xl transition-all shadow-[0_0_15px_rgba(245,158,11,0.05)] flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Անցնել Կորտ</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* SWIMMING CARD */}
                    <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] overflow-hidden hover:border-cyan-500/50 hover:bg-slate-900/60 transition-all duration-300 flex flex-col group hover:-translate-y-1 backdrop-blur-md">
                      <div className="h-44 bg-slate-950/80 relative flex items-center justify-center p-6 text-white overflow-hidden border-b border-white/15">
                        <div className="absolute inset-y-0 left-16 w-px bg-white/5" />
                        <div className="absolute inset-y-0 left-32 w-px bg-white/5" />
                        
                        <motion.div 
                          className="relative z-10 flex flex-col items-center gap-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          <span className="text-5xl drop-shadow-[0_0_15px_rgba(6,182,212,0.2)]">🏊‍♂️</span>
                          <span className="font-mono text-[9px] bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-md font-bold uppercase tracking-widest text-cyan-400">
                            Piscina Olímpica
                          </span>
                        </motion.div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h4 className="text-lg font-black text-slate-100 flex items-center gap-2 uppercase tracking-wide">
                            <span>Լող (Natación)</span>
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed font-light">
                            Մրցեք Օլիմպիական լողուղում զարմանահրաշ մարմնամարզիկների հետ: Յուրաքանչյուր ճիշտ քայլ տալիս է տուրբո-լողի արագացում:
                          </p>
                        </div>
                        
                        <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-widest">
                          <span>🎯 6 սցենարներ</span>
                          <span className="text-cyan-400 font-mono">Past & Future</span>
                        </div>

                        <button
                          id="start-swimming"
                          onClick={() => handleStartGame('swimming')}
                          className="w-full bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500 font-black text-xs uppercase tracking-widest py-3 px-4 rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.05)] flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Մտնել Լողավազան</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* GOR'S CUSTOM ATHLETE PROFILE CUSTOMIZER */}
                <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] p-6 backdrop-blur-xl relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-6 relative z-10">
                    <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
                      <Settings className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-slate-100 uppercase tracking-wide">Չեմպիոն Գոռի Մարզահագուստի Կարգավորումները</h4>
                      <p className="text-xs text-slate-400 font-light">Կարգավորիր քո խաղացողի արտաքինն ու դաշտային համարը</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
                    <div>
                      <label className="block text-xs font-bold text-slate-450 mb-2 uppercase tracking-wider">Խաղացողի Անունը</label>
                      <input 
                        type="text" 
                        value={profile.name}
                        onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:bg-slate-900 transition-all shadow-inner"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-450 mb-2 uppercase tracking-wider">Մարզահագուստի Գույնը</label>
                      <div className="flex items-center gap-2 bg-slate-950/80 border border-white/10 rounded-xl px-2 py-1.5 h-[42px]">
                        {[
                          { name: 'Gold', hex: '#ffd700' },
                          { name: 'Armenia Red', hex: '#d91c1c' },
                          { name: 'Spain Red', hex: '#8a0a1f' },
                          { name: 'Electric Teal', hex: '#0ea5e9' },
                          { name: 'Epic Cyan', hex: '#14b8a6' },
                        ].map((color) => (
                          <button
                            key={color.hex}
                            onClick={() => {
                              setProfile(prev => ({ ...prev, jerseyColor: color.hex }));
                              triggerSound('success');
                            }}
                            className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer flex items-center justify-center ${
                              profile.jerseyColor === color.hex ? 'border-amber-400 scale-110 shadow-md' : 'border-transparent hover:scale-105'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          >
                            {profile.jerseyColor === color.hex && <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-455 mb-2 uppercase tracking-wider">Մարզաշապիկի Համարը</label>
                      <input 
                        type="number" 
                        value={profile.jerseyNumber}
                        onChange={(e) => setProfile(prev => ({ ...prev, jerseyNumber: e.target.value }))}
                        min="1"
                        max="99"
                        className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-100 focus:outline-none focus:border-cyan-400 focus:bg-slate-900 transition-all shadow-inner"
                      />
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              
              /* ==================== SCREEN: ACTIVE PLAY SESSION ==================== */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Side: Game Status & Scenery Simulator Graphic (7 columns) */}
                <div className="lg:col-span-7 flex flex-col space-y-5">
                  
                  {/* Active Question Bar info */}
                  <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] p-5 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono font-bold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full uppercase tracking-wider">
                        {selectedSport === 'football' ? '⚽ ՖՈՒՏԲՈԼ / Fútbol' : selectedSport === 'tennis' ? '🎾 ԹԵՆԻՍ / Tenis' : '🏊 ԼՈՂ / Natación'}
                      </span>
                      <h3 className="text-sm font-black text-slate-400 mt-2 uppercase tracking-widest">
                        Սցենար {currentScenarioIndex + 1}-ը 6-ից
                      </h3>
                    </div>

                    {/* Score display */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-[9px] text-slate-500 font-extrabold uppercase tracking-widest">Ճիշտ գնդակներ (Goles)</p>
                        <p className="text-lg font-mono font-bold text-cyan-400">{score} / 6</p>
                      </div>
                      <div className="bg-cyan-550/10 border border-cyan-500/20 text-cyan-400 p-2.5 rounded-xl">
                        <Trophy className="w-5 h-5 text-amber-400 animate-pulse" />
                      </div>
                    </div>
                  </div>

                  {/* ========================================================== */}
                  {/* GRAPHIC EMULATOR / ANIMATION STAGE                         */}
                  {/* ========================================================== */}
                  <div className="relative h-72 sm:h-80 rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 bg-slate-950 flex flex-col justify-end">
                    
                    {/* Backgrounds based on sports */}
                    {selectedSport === 'football' && (
                      <div className="absolute inset-0 bg-emerald-700 flex flex-col justify-end overflow-hidden p-4">
                        <div className="absolute inset-0 bg-radial-gradient from-emerald-500 to-emerald-800 opacity-90" />
                        
                        {/* Football Field Lines */}
                        <div className="absolute inset-x-0 bottom-0 h-44 border-t border-white/40" />
                        <div className="absolute left-1/4 right-1/4 bottom-0 h-32 border-x border-t border-white/40" />
                        <div className="absolute left-1/3 right-1/3 bottom-0 h-10 border-x border-t border-white/40" />
                        {/* Penalty Spot */}
                        <div className="absolute left-1/2 bottom-8 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-md" />

                        {/* Goalposts SVG */}
                        <svg className="absolute top-12 left-1/2 -translate-x-1/2 w-72 h-36" viewBox="0 0 200 100">
                          {/* Net mesh */}
                          <pattern id="net-pattern" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                            <path d="M 8 0 L 0 8 M 0 0 L 8 8" fill="none" stroke="#fff" strokeWidth="0.5" strokeOpacity="0.4" />
                          </pattern>
                          <rect x="25" y="10" width="150" height="75" fill="url(#net-pattern)" />
                          
                          {/* Frame posts */}
                          <line x1="25" y1="10" x2="175" y2="10" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
                          <line x1="25" y1="10" x2="25" y2="85" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
                          <line x1="175" y1="10" x2="175" y2="85" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
                        </svg>

                        {/* Goalkeeper */}
                        <motion.div 
                          className="absolute z-10"
                          initial={{ left: "50%", bottom: "115px" }}
                          animate={{ 
                            left: simState === 'scoring' ? "35%" : simState === 'saving' ? "50%" : "50%",
                            bottom: simState === 'scoring' ? "115px" : simState === 'saving' ? "105px" : "115px",
                            scale: simState === 'saving' ? 1.05 : 1,
                            rotate: simState === 'scoring' ? -35 : simState === 'saving' ? 10 : 0
                          }}
                          transition={{ type: "spring", stiffness: 100, damping: 10 }}
                          style={{ x: "-50%" }}
                        >
                          <div className="flex flex-col items-center">
                            {/* Goalkeeper Gloves */}
                            <div className="flex gap-7 -mb-2">
                              <span className="text-lg">🧤</span>
                              <span className="text-lg">🧤</span>
                            </div>
                            <div className="bg-sky-500 border border-white text-white font-black text-[9px] w-9 h-9 rounded-full flex items-center justify-center shadow-lg uppercase">
                              GK
                            </div>
                            {/* Torso */}
                            <div className="bg-sky-600 w-5 h-3 rounded-b-md" />
                          </div>
                        </motion.div>

                        {/* Football Ball */}
                        <motion.div
                          className="absolute z-20 left-1/2 bottom-8 origin-center"
                          initial={{ scale: 1, x: "-50%", y: 0 }}
                          animate={{
                            x: simState === 'scoring' ? "120px" : simState === 'saving' ? "0px" : "-50%",
                            y: simState === 'scoring' ? "-155px" : simState === 'saving' ? "-95px" : "0px",
                            scale: simState === 'scoring' || simState === 'saving' ? 0.45 : 1.1,
                            rotate: simState === 'scoring' || simState === 'saving' ? 720 : 0
                          }}
                          transition={{ duration: 1.1, ease: "easeOut" }}
                        >
                          <span className="text-3xl filter drop-shadow-md">⚽</span>
                        </motion.div>

                        {/* Gor (Kicker) Avatar representation */}
                        <div className="absolute bottom-4 left-1/3 -translate-x-1/2 z-10 flex flex-col items-center">
                          <motion.div 
                            className="flex flex-col items-center"
                            animate={{ 
                              scale: simState === 'kicking' ? [1, 1.15, 1] : 1,
                              rotate: simState === 'kicking' ? [0, 15, 0] : 0
                            }}
                          >
                            <div 
                              className="w-10 h-10 rounded-full border border-white text-slate-900 font-extrabold flex items-center justify-center shadow-md relative"
                              style={{ backgroundColor: profile.jerseyColor }}
                            >
                              <span className="text-xs">{profile.jerseyNumber}</span>
                              <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] bg-slate-950 text-white font-bold px-1.5 py-0.2 rounded">
                                GOR
                              </div>
                            </div>
                            <div className="bg-slate-900 text-[9px] text-white font-bold px-2 py-0.5 rounded-full mt-1 uppercase">
                               striker
                            </div>
                          </motion.div>
                        </div>

                        {/* Live commentary / Celebration flags */}
                        <AnimatePresence>
                          {simState === 'scoring' && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.5, y: -20 }}
                              animate={{ opacity: 1, scale: 1.2, y: 0 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                              className="absolute top-1/3 left-1/2 -translate-x-1/2 z-30 bg-amber-400 text-slate-950 font-black text-2xl px-6 py-2 rounded-2xl shadow-2xl flex flex-col items-center line-bounce border-4 border-white"
                            >
                              <span>ԳՈ՜Լ (¡GOOOOOL!)</span>
                              <span className="text-xs font-mono tracking-widest uppercase">Հոյակապ Հարված Գոռի կողմից</span>
                            </motion.div>
                          )}
                          {simState === 'saving' && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.5, y: -20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                              className="absolute top-1/3 left-1/2 -translate-x-1/2 z-30 bg-rose-600 text-white font-black text-md px-4 py-1.5 rounded-xl shadow-lg flex flex-col items-center border border-white"
                            >
                              <span>¡GUARDADO! (Դարպասապահը սեյվ արեց)</span>
                              <span className="text-[10px] font-mono tracking-wide uppercase">Փոխեք ձեր քերականական հարվածը</span>
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    )}

                    {selectedSport === 'tennis' && (
                      <div className="absolute inset-0 bg-amber-700 flex flex-col justify-end overflow-hidden p-4">
                        {/* Court clay colors */}
                        <div className="absolute inset-0 bg-radial-gradient from-orange-600 to-amber-900 opacity-90" />
                        
                        {/* Court Lines SVGs */}
                        <div className="absolute inset-y-0 left-0 right-0 top-1/3 border-y border-white/40" />
                        <div className="absolute left-6 right-6 top-1/4 bottom-0 border-x-2 border-white/30" />
                        <div className="absolute left-1/2 top-1/4 bottom-0 w-0.5 bg-white/40" />
                        <div className="absolute top-1/2 left-6 right-6 h-0.5 bg-white/40" />
                        
                        {/* Net */}
                        <div className="absolute top-1/3 left-0 right-0 h-4 bg-slate-900/10 border-y-2 border-white/60 flex items-center justify-between backdrop-blur-[1px]">
                          <div className="bg-white/80 w-3 h-full" />
                          <div className="bg-white/80 w-3 h-full" />
                        </div>

                        {/* Defending Opponent Trainer (AI) */}
                        <motion.div 
                          className="absolute z-10 top-12"
                          animate={{ 
                            left: simState === 'ace' ? "80%" : "50%",
                            scale: simState === 'ace' ? 0.9 : 1,
                            rotate: simState === 'ace' ? -45 : 0
                          }}
                          style={{ x: "-50%" }}
                        >
                          <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-orange-200">Rival</span>
                            <div className="bg-indigo-600 border border-white text-white font-black text-[9px] w-8 h-8 rounded-full flex items-center justify-center shadow">
                              🤖
                            </div>
                          </div>
                        </motion.div>

                        {/* Tennis Ball with Motion Trails */}
                        <motion.div
                          className="absolute z-20 left-1/2 top-14 origin-center"
                          initial={{ scale: 1, x: "-50%", y: 0 }}
                          animate={{
                            x: simState === 'ace' ? "100px" : simState === 'out' ? "0px" : "10px",
                            y: simState === 'ace' ? "185px" : simState === 'out' ? "65px" : "0px",
                            scale: simState === 'ace' || simState === 'out' ? 1.6 : 0.65,
                          }}
                          transition={{ duration: 1, ease: "circOut" }}
                        >
                          <div className="relative">
                            {simState === 'ace' && (
                              <div className="absolute inset-0 bg-yellow-400 blur-sm rounded-full animate-ping" />
                            )}
                            <span className="text-2xl filter drop-shadow">🎾</span>
                          </div>
                        </motion.div>

                        {/* GOR Representer */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
                          <motion.div 
                            className="flex flex-col items-center animate-bounce duration-1000"
                            animate={{ 
                              scale: simState === 'rally' ? [1, 1.2, 1] : 1,
                            }}
                          >
                            <div 
                              className="w-10 h-10 rounded-full border border-white text-slate-900 font-extrabold flex items-center justify-center shadow relative"
                              style={{ backgroundColor: profile.jerseyColor }}
                            >
                              <span className="text-xs">{profile.jerseyNumber}</span>
                              <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] bg-slate-950 text-white font-bold px-1.5 py-0.2 rounded whitespace-nowrap">
                                ԳՈՌ (GOR)
                              </div>
                            </div>
                            <div className="bg-emerald-800 text-[9px] text-emerald-100 font-bold px-2 py-0.5 rounded-full mt-1 uppercase">
                              🎾 Racket King
                            </div>
                          </motion.div>
                        </div>

                        {/* Announcement bubbles */}
                        <AnimatePresence>
                          {simState === 'ace' && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.5, y: -20 }}
                              animate={{ opacity: 1, scale: 1.1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                              className="absolute top-1/3 left-1/2 -translate-x-1/2 z-30 bg-amber-400 text-slate-950 font-black text-xl px-4 py-1.5 rounded-2xl shadow-2xl flex flex-col items-center border border-white"
                            >
                              <span>ՄԻԱՎՈՐ (¡ACE / PUNTO!)</span>
                              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-800">Հարված կորտի անկյունը</span>
                            </motion.div>
                          )}
                          {simState === 'out' && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.5, y: -20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                              className="absolute top-1/3 left-1/2 -translate-x-1/2 z-30 bg-rose-600 text-white font-black text-sm px-4 py-1 rounded-xl shadow border border-white"
                            >
                              <span>¡FUERA! (Աութ կամ ցանց)</span>
                              <span className="text-[9px] font-mono uppercase">Կրկնիր քոնյուգացիաները</span>
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    )}

                    {selectedSport === 'swimming' && (
                      <div className="absolute inset-0 bg-cyan-700 flex flex-col justify-between overflow-hidden p-3 text-white">
                        <div className="absolute inset-0 bg-radial-gradient from-cyan-400 to-cyan-800 opacity-95" />
                        
                        {/* Swimming Lane ropes */}
                        <div className="absolute inset-x-0 top-1/4 h-0.5 bg-red-400 opacity-65 border-b border-dashed border-white/30" />
                        <div className="absolute inset-x-0 top-2/4 h-0.5 bg-yellow-400 opacity-65 border-b border-dashed border-white/30" />
                        <div className="absolute inset-x-0 top-3/4 h-0.5 bg-red-400 opacity-65 border-b border-dashed border-white/30" />

                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[9px] uppercase font-bold tracking-wider text-cyan-200 origin-center -rotate-90">
                          ՄԵԿՆԱՐԿ (SALIDA)
                        </div>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] uppercase font-bold tracking-wider text-red-300 origin-center rotate-90">
                          ԿԻՍԱՖԻՆԻՇ / META
                        </div>

                        {/* Lanes swim tracks */}
                        {/* LANE 1: DIEGO */}
                        <div className="relative flex items-center h-16 w-full px-8">
                          <span className="text-[10px] absolute left-3 text-cyan-200 font-bold font-mono">L1</span>
                          <motion.div 
                            className="absolute"
                            animate={{ left: `${15 + aiSwimProgress1 * 0.7}%` }}
                            transition={{ duration: 1.2, type: "spring" }}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="text-xl">🏊‍♂️</span>
                              <span className="text-[8px] bg-slate-950/40 px-1 py-0.2 rounded font-bold whitespace-nowrap">Diego</span>
                            </div>
                          </motion.div>
                        </div>

                        {/* LANE 2: GOR (The USER) */}
                        <div className="relative flex items-center h-16 w-full px-8 bg-cyan-500/15">
                          <span className="text-[10px] absolute left-3 text-emerald-300 font-bold font-mono">L2</span>
                          
                          {/* Turbo particles water ripples behind Gor */}
                          {simState === 'speed_boost' && (
                            <div className="absolute right-full h-full flex items-center gap-1 animate-pulse">
                              <span className="text-xs text-teal-200 animate-ping">🫧</span>
                              <span className="text-xs text-blue-200 animate-ping">🫧</span>
                            </div>
                          )}

                          <motion.div 
                            className="absolute"
                            animate={{ left: `${15 + swimProgress * 0.7}%` }}
                            transition={{ duration: 1.4, type: "spring", stiffness: 85 }}
                          >
                            <div className="flex items-center gap-1.5 relative">
                              <div className="absolute -top-4 left-0 text-[10px] bg-amber-400 text-slate-900 font-extrabold px-1.5 py-0.1 rounded-full border border-white">
                                ԳՈՌ
                              </div>
                              <span className="text-2.5xl animate-bounce">🏊‍♂️</span>
                              <span className="text-[8px] border border-white font-extrabold px-1 py-0.2 rounded" style={{ backgroundColor: profile.jerseyColor, color: '#1e293b' }}>
                                №{profile.jerseyNumber}
                              </span>
                            </div>
                          </motion.div>
                        </div>

                        {/* LANE 3: MATEO */}
                        <div className="relative flex items-center h-16 w-full px-8">
                          <span className="text-[10px] absolute left-3 text-cyan-200 font-bold font-mono">L3</span>
                          <motion.div 
                            className="absolute"
                            animate={{ left: `${15 + aiSwimProgress2 * 0.7}%` }}
                            transition={{ duration: 1.2, type: "spring" }}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="text-xl">🏊‍♂️</span>
                              <span className="text-[8px] bg-slate-950/40 px-1 py-0.2 rounded font-bold whitespace-nowrap">Mateo</span>
                            </div>
                          </motion.div>
                        </div>

                        {/* Interactive floating signs */}
                        <AnimatePresence>
                          {simState === 'speed_boost' && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.5, y: -10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-35 bg-teal-400 text-slate-950 font-black text-xs px-3 py-1.5 rounded-lg shadow-lg uppercase"
                            >
                              Տուրբո արագություն! ¡Turbo Splash! 🌊
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    )}

                  </div>

                </div>

                {/* Right Side: Grammar Problem Arena (5 columns) */}
                <div className="lg:col-span-5 flex flex-col space-y-4">
                  
                  {/* Current Active Scenario Question Display */}
                  <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] p-5 sm:p-6 shadow-2xl backdrop-blur-xl flex-1 flex flex-col justify-between space-y-5 relative overflow-hidden">
                    
                    <div className="space-y-4 relative z-10">
                      
                      {/* Scenario context */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[9px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                            {currentScenario.tense === 'past' ? 'Pretérito Indefinido (Անցյալ)' : 'Futuro Simple (Ապառնի)'}
                          </span>
                          <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5 mt-1">
                            <span>Բայի հիմքը՝</span>
                            <span className="font-mono text-cyan-300 font-bold underline bg-white/5 px-2 py-0.5 rounded">
                              {currentScenario.verbBaseEs}
                            </span>
                          </p>
                        </div>

                        {/* Help Button directly inside scenario */}
                        <button
                          onClick={() => {
                            setSelectedInfinitive(currentScenario.verbBaseEs.split(' ')[0]);
                            setActiveTab('verbs');
                          }}
                          className="text-xs text-amber-405 text-cyan-400 hover:text-cyan-300 font-black flex items-center gap-1 cursor-pointer transition border border-white/5 bg-slate-950/60 px-2.5 py-1 rounded-xl"
                          title="Բացել քերականության աղյուսակը"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Կանոններ</span>
                        </button>
                      </div>

                      {/* Sports Action Description */}
                      <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-3.5 text-xs text-slate-300 leading-relaxed font-light italic">
                        🧑‍💻 {currentScenario.scenarioTextAr || "Օգնիր Գոռին կատարել ճիշտ փոխանցումը:"}
                      </div>

                      {/* ARMENIAN PROMPT SENTENCE */}
                      <div className="space-y-1">
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">🇦🇲 Հայերեն Նախադասությունը՝</p>
                        <h4 className="text-base font-extrabold text-slate-100 leading-snug">
                          {currentScenario.armenianSentence}
                        </h4>
                      </div>

                      {/* SPANISH FILL-IN-THE-BLANK (HOVERABLE WORD CHUNKS) */}
                      <div className="space-y-2 border-t border-white/10 pt-4">
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                          <span>🇪🇸 Իսպաներեն (հպվիր թարգմանության համար)</span>
                          <Eye className="w-3 h-3 text-cyan-400" />
                        </p>
                        
                        <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-4 flex flex-wrap gap-x-2 gap-y-2 items-center text-sm font-semibold select-none leading-relaxed">
                          {currentScenario.spanishWithBlank.split(" ").map((word, wIdx) => {
                            const isBlank = word === "___";
                            if (isBlank) {
                              return (
                                <span 
                                  key={wIdx} 
                                  className={`px-3 py-1 rounded-xl font-black text-base border-2 border-dashed ${
                                    isAnswered
                                      ? isCorrect
                                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                                        : 'bg-rose-500/10 border-rose-500 text-rose-400'
                                      : 'bg-amber-500/10 border-amber-500/40 text-amber-300 animate-pulse'
                                  }`}
                                >
                                  {isAnswered ? currentScenario.spanishCorrect : '___'}
                                </span>
                              );
                            }

                            return (
                              <span 
                                key={wIdx}
                                onMouseEnter={(e) => handleWordHover(e, word)}
                                onMouseLeave={handleWordLeave}
                                onClick={(e) => handleWordHover(e, word)}
                                className="cursor-pointer border-b border-dashed border-slate-600 hover:border-cyan-400 hover:text-cyan-400 text-slate-300 transition-all font-bold"
                              >
                                {word}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                    {/* INTERACTION CORNER */}
                    <div className="space-y-3 pt-2 relative z-10">
                      <AnimatePresence mode="wait">
                        
                        {/* Option 1: CHOICE BUTTONS */}
                        {!isAnswered && profile.gameMode === 'choices' && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="grid grid-cols-1 gap-2.5"
                          >
                            <p className="text-[10px] text-slate-500 font-extrabold uppercase mb-1 tracking-wider">Ընտրիր ճիշտ խոնարհումը՝</p>
                            {currentScenario.options.map((opt, oIdx) => (
                              <button
                                key={opt}
                                id={`option-${oIdx}`}
                                onClick={() => checkAnswer(opt)}
                                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 text-slate-100 font-bold text-sm py-4.5 px-5 rounded-xl shadow-xs transition-all text-left flex items-center justify-between cursor-pointer"
                              >
                                <span className="font-mono text-base">{opt}</span>
                                <span className="text-[10px] text-slate-500 bg-slate-950/80 px-2 py-0.5 rounded uppercase font-bold">
                                  {oIdx === 0 ? 'A' : oIdx === 1 ? 'B' : 'C'}
                                </span>
                              </button>
                            ))}
                          </motion.div>
                        )}

                        {/* Option 2: HARD TYPING INPUT */}
                        {!isAnswered && profile.gameMode === 'typing' && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="space-y-2.5"
                          >
                            <p className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">Գրիր բայի ճիշտ խոնարհումը Իսպաներենով՝</p>
                            <div className="flex gap-2">
                              <input 
                                type="text"
                                value={userAnswer}
                                onChange={(e) => setUserAnswer(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && checkAnswer(userAnswer)}
                                placeholder="օրինակ՝ marqué"
                                className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-base font-mono font-bold text-white focus:outline-none focus:border-cyan-400 focus:bg-slate-900 transition"
                                autoFocus
                              />
                              <button
                                id="submit-answer"
                                onClick={() => checkAnswer(userAnswer)}
                                className="bg-cyan-600 hover:bg-cyan-500 text-white font-extrabold text-xs uppercase tracking-widest px-6 rounded-xl transition cursor-pointer"
                              >
                                Ստուգել
                              </button>
                            </div>
                            <div className="text-[10px] text-slate-500 italic space-x-1">
                              <span>Հուշում՝</span>
                              <span className="font-mono bg-slate-950 border border-white/5 px-1.5 py-0.5 rounded select-none text-slate-400 font-bold">
                                Բառը սկսվում է «{currentScenario.spanishCorrect[0]}» տառով և ունի {currentScenario.spanishCorrect.length} նիշ:
                              </span>
                            </div>
                          </motion.div>
                        )}

                        {/* FEEDBACK STATE */}
                        {isAnswered && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-2xl space-y-3.5 border ${
                              isCorrect 
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-100' 
                                : 'bg-rose-500/10 border-rose-500/30 text-rose-100'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-0.5">
                                {isCorrect ? <CheckCircle className="w-5 h-5 text-emerald-400 animate-pulse" /> : <XCircle className="w-5 h-5 text-rose-400" />}
                              </div>
                              <div className="space-y-1">
                                <h5 className={`font-black text-sm uppercase ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                                  {isCorrect ? 'ՀՐԱՇԱԼԻ Է! ¡Excelente!' : 'ՕՈՒ, ՍԽԱԼ Է: ¡Inténtalo de nuevo!'}
                                </h5>
                                <p className="text-xs font-light">
                                  {isCorrect 
                                    ? `Դուք ճիշտ խոնարհեցիք բայը՝ «${currentScenario.spanishCorrect}»:` 
                                    : `Ճիշտ ձևն էր՝ «${currentScenario.spanishCorrect}»:`}
                                </p>
                              </div>
                            </div>

                            {/* GRAMMAR TIPS EXPANDER */}
                            <div className="border-t border-white/10 pt-3 space-y-3">
                              {/* Armenian explanation */}
                              <div className="space-y-1">
                                <p className="text-[9px] text-slate-500 font-black uppercase tracking-wider">🇦🇲 Քերականության Կանոնը՝</p>
                                <p className="text-xs text-slate-300 leading-normal font-sans font-light">
                                  {currentScenario.grammarTipAr}
                                </p>
                              </div>

                              {/* Spanish grammar item */}
                              <div className="space-y-1">
                                <p className="text-[9px] text-slate-500 font-black uppercase tracking-wider">🇪🇸 Regla de Gramática:</p>
                                <p className="text-xs text-slate-400 font-mono leading-normal font-light">
                                  {currentScenario.grammarTipEs}
                                </p>
                              </div>
                            </div>

                            <button
                              id="next-scenario"
                              onClick={handleNext}
                              className="w-full bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 font-black text-xs uppercase tracking-widest py-3.5 px-4 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <span>
                                {currentScenarioIndex < filteredScenarios.length - 1 ? 'Հաջորդ սցենարը' : 'Տեսնել արդյունքները'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>

                          </motion.div>
                        )}

                      </AnimatePresence>
                    </div>

                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* 2. VERBS STUDY GUIDE TAB */}
        {activeTab === 'verbs' && (
          <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] p-6 backdrop-blur-xl shadow-2xl space-y-6">
            
            <div className="border-b border-white/10 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-white flex items-center gap-2 uppercase tracking-wide">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  <span>Իսպաներեն Բայերի Քերականության Ուղեցույց (Guía de Verbos)</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Սովորիր անցյալ (Pretérito Indefinido) և ապառնի (Futuro) ժամանակաձևերի խոնարհման վերջավորությունները
                </p>
              </div>

              {/* Selector for verbs to examine */}
              <select 
                value={selectedInfinitive}
                onChange={(e) => setSelectedInfinitive(e.target.value)}
                className="bg-slate-950/85 border border-white/10 rounded-xl px-4.5 py-2.5 text-sm font-bold text-slate-100 focus:outline-none focus:border-cyan-400 cursor-pointer shadow-inner min-w-[200px]"
              >
                {Object.keys(verbDatabase).map((v) => (
                  <option key={v} value={v} className="bg-slate-950 text-slate-100">
                    {v} ({verbDatabase[v].meaning})
                  </option>
                ))}
              </select>
            </div>

            {/* General Spanish Rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Past Tense Pretérito explanation */}
              <div className="bg-slate-950/40 rounded-2xl p-5 border border-white/5 relative overflow-hidden">
                <span className="text-[9px] font-bold bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-2 py-0.5 rounded absolute top-3 right-3 uppercase tracking-wider">
                  Past Tense
                </span>
                
                <h4 className="text-base font-black text-slate-100 mb-2 uppercase tracking-wide">
                  1. Pretérito Indefinido (Միանվագ Անցյալ)
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-4 font-light">
                  Օգտագործվում է անցյալում ավարտված և կոնկրետ ժամանակում տեղի ունեցած գործողությունների համար (օրինակ՝ երեկ, անցյալ տարի):
                </p>

                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ստանդարտ վերջավորություններ (-ar / -er, -ir)՝</h5>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-950/80 p-3 border border-white/10 rounded-xl space-y-1">
                      <p className="font-extrabold text-slate-350 border-b border-white/5 pb-0.5">Բայեր -ar</p>
                      <ul className="font-mono space-y-0.5 text-slate-400">
                        <li>yo: <span className="text-cyan-400 font-bold">-é</span></li>
                        <li>tú: <span className="text-cyan-400 font-bold">-aste</span></li>
                        <li>él/ella: <span className="text-cyan-400 font-bold">-ó</span></li>
                        <li>nosotros: <span className="text-cyan-400 font-bold">-amos</span></li>
                        <li>vosotros: <span className="text-cyan-400 font-bold">-asteis</span></li>
                        <li>ellos: <span className="text-cyan-400 font-bold">-aron</span></li>
                      </ul>
                    </div>

                    <div className="bg-slate-950/80 p-3 border border-white/10 rounded-xl space-y-1">
                      <p className="font-extrabold text-slate-350 border-b border-white/5 pb-0.5">Բայեր -er / -ir</p>
                      <ul className="font-mono space-y-0.5 text-slate-400">
                        <li>yo: <span className="text-cyan-400 font-bold">-í</span></li>
                        <li>tú: <span className="text-cyan-400 font-bold">-iste</span></li>
                        <li>él/ella: <span className="text-cyan-400 font-bold">-ió</span></li>
                        <li>nosotros: <span className="text-cyan-400 font-bold">-imos</span></li>
                        <li>vosotros: <span className="text-cyan-400 font-bold">-isteis</span></li>
                        <li>ellos: <span className="text-cyan-400 font-bold">-ieron</span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Future Tense Futuro explanation */}
              <div className="bg-slate-950/40 rounded-2xl p-5 border border-white/5 relative overflow-hidden">
                <span className="text-[9px] font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400 px-2 py-0.5 rounded absolute top-3 right-3 uppercase tracking-wider">
                  Future Tense
                </span>

                <h4 className="text-base font-black text-slate-100 mb-2 uppercase tracking-wide">
                  2. Futuro Simple (Ապառնի ժամանակ)
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-4 font-light">
                  Ամենահեշտ ժամանակն է: Վերջավորությունները նույնն են <span className="font-bold text-slate-300">-ar, -er, -ir</span> բոլոր խմբերի համար և պարզապես ավելացվում են անփոփոխ անորոշ բային (Infinitive):
                </p>

                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ստանդարտ վերջավորություններ (կցվում են Infinitive-ին)՝</h5>
                  
                  <div className="bg-slate-950/80 p-3 border border-white/10 rounded-xl text-xs">
                    <ul className="font-mono grid grid-cols-2 gap-x-4 gap-y-1 text-slate-400">
                      <li>yo: <span className="text-amber-400 font-bold">-aré / -eré</span> (-é)</li>
                      <li>tú: <span className="text-amber-400 font-bold">-arás / -erás</span> (-ás)</li>
                      <li>él/ella: <span className="text-amber-400 font-bold">-ará / -erá</span> (-á)</li>
                      <li>nosotros: <span className="text-amber-400 font-bold">-aremos / -eremos</span> (-emos)</li>
                      <li>vosotros: <span className="text-amber-400 font-bold">-aréis / -eréis</span> (-éis)</li>
                      <li>ellos: <span className="text-amber-400 font-bold">-arán / -erán</span> (-án)</li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            {/* DYNAMIC SELECTED VERB INTERACTIVE BOX */}
            {verbDatabase[selectedInfinitive] && (
              <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold font-mono text-cyan-400 uppercase tracking-widest">Խոնարհման Նմուշ</span>
                    <h4 className="text-lg font-black text-white mt-1 uppercase">
                      {selectedInfinitive.toUpperCase()} — {verbDatabase[selectedInfinitive].meaning}
                    </h4>
                  </div>
                  <span className="text-xs font-extrabold bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-3 py-1 rounded-full uppercase">
                    տիպը՝ {verbDatabase[selectedInfinitive].type}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Past conjugation list */}
                  <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 shadow-xs space-y-2">
                    <p className="text-xs font-bold text-slate-300 border-b border-white/5 pb-2 flex items-center justify-between">
                      <span>Pretérito Indefinido (Անցյալ)</span>
                      <span className="text-[10px] font-mono text-cyan-400">Ayer / Pasado</span>
                    </p>
                    <ul className="font-mono text-xs space-y-1.5 text-slate-400">
                      <li className="flex justify-between"><span>Yo (ես):</span><span className="font-bold text-cyan-350">{verbDatabase[selectedInfinitive].past.yo}</span></li>
                      <li className="flex justify-between"><span>Tú (դու):</span><span className="font-bold text-cyan-350">{verbDatabase[selectedInfinitive].past.tú}</span></li>
                      <li className="flex justify-between"><span>Él/Ella (նա):</span><span className="font-bold text-cyan-350">{verbDatabase[selectedInfinitive].past.él}</span></li>
                      <li className="flex justify-between"><span>Nosotros (մենք):</span><span className="font-bold text-cyan-350">{verbDatabase[selectedInfinitive].past.nosotros}</span></li>
                      <li className="flex justify-between"><span>Vosotros (դուք):</span><span className="font-bold text-cyan-350">{verbDatabase[selectedInfinitive].past.vosotros}</span></li>
                      <li className="flex justify-between"><span>Ellos (նրանք):</span><span className="font-bold text-cyan-350">{verbDatabase[selectedInfinitive].past.ellos}</span></li>
                    </ul>
                  </div>

                  {/* Future conjugation list */}
                  <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 shadow-xs space-y-2">
                    <p className="text-xs font-bold text-slate-300 border-b border-white/5 pb-2 flex items-center justify-between">
                      <span>Futuro Simple (Ապառնի)</span>
                      <span className="text-[10px] font-mono text-amber-400">Mañana / Pronto</span>
                    </p>
                    <ul className="font-mono text-xs space-y-1.5 text-slate-400">
                      <li className="flex justify-between"><span>Yo (ես):</span><span className="font-bold text-amber-350">{verbDatabase[selectedInfinitive].future.yo}</span></li>
                      <li className="flex justify-between"><span>Tú (դու):</span><span className="font-bold text-amber-350">{verbDatabase[selectedInfinitive].future.tú}</span></li>
                      <li className="flex justify-between"><span>Él/Ella (նա):</span><span className="font-bold text-amber-350">{verbDatabase[selectedInfinitive].future.él}</span></li>
                      <li className="flex justify-between"><span>Nosotros (մենք):</span><span className="font-bold text-amber-350">{verbDatabase[selectedInfinitive].future.nosotros}</span></li>
                      <li className="flex justify-between"><span>Vosotros (դուք):</span><span className="font-bold text-amber-350">{verbDatabase[selectedInfinitive].future.vosotros}</span></li>
                      <li className="flex justify-between"><span>Ellos (նրանք):</span><span className="font-bold text-amber-350">{verbDatabase[selectedInfinitive].future.ellos}</span></li>
                    </ul>
                  </div>

                </div>
              </div>
            )}

            <button
              onClick={() => setActiveTab('play')}
              className="bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500 font-black text-xs uppercase tracking-widest py-3 px-5 rounded-xl transition flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.05)]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Վերադառնալ դեպի Մարզադաշտ</span>
            </button>

          </div>
        )}

        {/* 3. LEADERBOARD & STATS TAB */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            
            <div className="bg-slate-900/40 border border-white/10 rounded-[2rem] p-6 backdrop-blur-xl shadow-2xl space-y-6">
              
              <div className="border-b border-white/10 pb-5">
                <h3 className="text-xl font-black text-white flex items-center gap-2 uppercase tracking-wide">
                  <Award className="w-5 h-5 text-cyan-400" />
                  <span>Չեմպիոն Գոռի Վիճակագրությունն ու Ձեռքբերումները (Éxitos)</span>
                </h3>
                <p className="text-xs text-slate-400 font-light font-sans">
                  Հետևիր քո սպորտային-քերականական առաջընթացին և հավաքիր բոլոր չեմպիոնական մեդալները
                </p>
              </div>

              {/* Grid of Scores */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                <div className="bg-slate-950/60 border border-white/10 text-white rounded-2xl p-5 flex items-center gap-4">
                  <div className="bg-amber-400/10 border border-amber-500/30 text-amber-400 p-3 rounded-xl">
                    <Trophy className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-[9px] text-slate-500 uppercase font-black tracking-widest">ԸՆԴՀԱՆՈՒՐ XP</h5>
                    <p className="text-2xl font-mono font-bold text-slate-150">{lifetimeScore} XP</p>
                    <p className="text-[10px] text-emerald-400 font-light">յուրաքանչյուր ճիշտը՝ +10 XP</p>
                  </div>
                </div>

                <div className="bg-gradient-to-tr from-cyan-600/20 to-indigo-600/20 border border-cyan-500/30 text-white rounded-2xl p-5 shadow-[0_0_20px_rgba(6,182,212,0.1)] flex items-center gap-4">
                  <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 p-3 rounded-xl">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-[9px] text-cyan-350 uppercase font-black tracking-widest">ՇԱՐՈՒՆԱԿԱԿԱՆ ՇԱՐՔ</h5>
                    <p className="text-2xl font-mono font-bold text-cyan-150">{streak} ճիշտ</p>
                    <p className="text-[10px] text-cyan-400 font-light">գերրեկորդային եռանդ</p>
                  </div>
                </div>

                <div className="bg-slate-950/60 border border-white/10 text-slate-300 rounded-2xl p-5 flex items-center gap-4">
                  <div className="bg-slate-950 text-slate-400 border border-white/5 p-3 rounded-xl">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-[9px] text-slate-500 uppercase font-black tracking-widest">ԽԱՂԱՑՈՂ</h5>
                    <p className="text-base font-extrabold text-slate-100 truncate max-w-[150px] uppercase">{profile.name}</p>
                    <p className="text-[9px] text-slate-400 font-mono">Համար {profile.jerseyNumber} / {profile.gameMode === 'choices' ? 'Տարբերակներ' : 'Գրավոր'}</p>
                  </div>
                </div>

              </div>

              {/* ACHIEVEMENTS / BADGES (BENTO BOX) */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  🏅 ՉԵՄՊԻՈՆԱԿԱՆ ՄԵԴԱԼՆԵՐ ԵՎ ԿՈՉՈՒՄՆԵՐ (Medallas)՝
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {achievements.map((badge) => (
                    <div 
                      key={badge.id}
                      className={`border rounded-2xl p-4 transition-all duration-300 flex flex-col items-center text-center justify-between space-y-3 ${
                        badge.earned 
                          ? 'bg-slate-950/80 border-amber-500/50 text-white shadow-[0_0_15px_rgba(245,158,11,0.1)]' 
                          : 'bg-slate-950/10 border-white/5 text-slate-500 opacity-40'
                      }`}
                    >
                      <div className="text-4xl animate-bounce" style={{ animationDuration: '4s' }}>{badge.icon}</div>
                      <div className="space-y-1">
                        <h5 className={`text-xs font-extrabold tracking-wide uppercase ${badge.earned ? 'text-amber-300' : 'text-slate-400'}`}>{badge.title}</h5>
                        <p className="text-[11px] leading-snug font-light text-slate-450">{badge.description}</p>
                      </div>

                      <span className={`text-[9px] font-black px-2.5 py-0.5 rounded-full ${
                        badge.earned 
                          ? 'bg-amber-400 text-slate-950 uppercase' 
                          : 'bg-white/5 border border-white/5 text-slate-500'
                      }`}>
                        {badge.earned ? 'ՆՎԱՃՎԱԾ Է' : 'Փակ է'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reset action helper */}
              <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="text-xs text-slate-450 font-light">
                  Ցանկանու՞մ եք զրոյացնել վիճակագրությունը և նորից սկսել մարզումները:
                </div>
                <button
                  id="reset-stats"
                  onClick={() => {
                    const confirm = window.confirm("Վստա՞հ եք, որ զրոյացնելու եք հաշիվը:");
                    if (confirm) {
                      setLifetimeScore(0);
                      setStreak(0);
                      setAchievements([
                        { id: 'fb_master', title: 'Ոսկե Խաղակոշիկ (Bota de Oro)', description: 'Գոլ խփիր ֆուտբոլային բոլոր 6 սցենարներում', earned: false, icon: '⚽' },
                        { id: 'tn_star', title: 'Ուիմբլդոնի Չեմպիոն (Campeón)', description: 'Հաջողությամբ ավարտիր թենիսի բոլոր սերվերը', earned: false, icon: '🎾' },
                        { id: 'sw_gold', title: 'Օլիմպիական Դելֆին', description: 'Հաղթիր լողի մրցավազքում ոսկե մեդալով', earned: false, icon: '🏊' },
                        { id: 'perfect_gamer', title: 'Իսպանախոս Չեմպիոն', description: 'Առանց ոչ մի սխալի պատասխանիր սպորտային բաժնին', earned: false, icon: '🥇' },
                      ]);
                      triggerSound('failure');
                    }
                  }}
                  className="px-3 py-1.5 border border-rose-500/30 hover:border-rose-500 text-rose-400 hover:bg-rose-950/20 font-bold text-xs rounded-lg transition-colors cursor-pointer"
                >
                  Զրոյացնել XP-ն
                </button>
              </div>

            </div>

            <div className="flex items-center justify-center pt-2">
              <button
                id="back-to-arena"
                onClick={() => { setActiveTab('play'); resetToHub(); }}
                className="bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500 font-black text-xs uppercase tracking-widest py-3 px-6 rounded-2xl transition flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              >
                <Dribbble className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '5s' }} />
                <span>Վերադառնալ Մարզադաշտ</span>
              </button>
            </div>

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer id="app_footer_info" className="border-t border-white/10 bg-slate-950/40 mt-12 py-6 text-center text-xs text-slate-500 font-medium backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="text-slate-400 font-light text-xs">© 2026 Deporte Español para Gor — Լեզվաբանական-սպորտային արձագանքող խաղային հավելված։</p>
          <p className="text-[10px] text-slate-650 font-light">
            Ավելացրեք ճիշտ բայաձևերը անցյալ (Pretérito Indefinido) կամ ապառնի (Futuro) ժամանակներում և վայելեք խաղը:
          </p>
        </div>
      </footer>

    </div>
  );
}
