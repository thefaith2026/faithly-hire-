import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, Sparkles, BookOpen, Award, Zap, ChevronRight, Music, 
  Volume2, VolumeX, HelpCircle, CheckCircle2, AlertCircle, 
  ArrowRight, RotateCcw, TrendingUp, Clock, Book, HelpCircle as QuestionIcon,
  Sliders, Plus, Trash2, Play, Square, Activity, Info, ChevronDown, Check
} from 'lucide-react';
import { GENERATED_TRACKS, generateProceduralLevel, GameLevel } from '../store/gameGenerator';

// Decorative climbing/floating dice background
function BackgroundDice() {
  const dice = ['🎲', '🎲', '🎲', '🎲', '🎲', '🎲'];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.05]">
      {dice.map((d, i) => (
        <motion.div
          key={i}
          initial={{ y: "110%", x: `${5 + i * 17}%`, rotate: 0 }}
          animate={{
            y: "-10%",
            rotate: [0, 180, 360, 180, 0]
          }}
          transition={{
            duration: 12 + i * 5,
            repeat: Infinity,
            ease: "linear",
            delay: i * 2
          }}
          className="absolute text-5xl font-sans"
        >
          {d}
        </motion.div>
      ))}
    </div>
  );
}

// 11 Elite Predefined Breathing Forms & Techniques
interface BreathingTechnique {
  id: string;
  name: string;
  inhale: number; // seconds
  holdIn: number; // seconds
  exhale: number; // seconds
  holdOut: number; // seconds
  description: string;
  benefits: string;
  category: string;
  color: string;
}

const PRESETS: BreathingTechnique[] = [
  {
    id: 'box',
    name: 'Tactical Box Breathing (Navy SEALs)',
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 4,
    description: 'The tactical standard for resetting the nervous system and regaining control under heavy distress.',
    benefits: 'Calms adrenal spikes, restores deep attention, and resets heart rhythm.',
    category: 'De-Stress',
    color: 'emerald'
  },
  {
    id: 'relax',
    name: '4-7-8 Tranquilizing Sleep Technique',
    inhale: 4,
    holdIn: 7,
    exhale: 8,
    holdOut: 0,
    description: 'Developed by Dr. Andrew Weil as a natural nervous system tranquilizer that turns down panic mode.',
    benefits: 'Quiets an overactive mind, relieves insomnia, and dissolves chronic anxiety.',
    category: 'Deep Sleep',
    color: 'violet'
  },
  {
    id: 'coherent',
    name: 'Resonant Coherent Heart Harmony',
    inhale: 5,
    holdIn: 0,
    exhale: 5,
    holdOut: 0,
    description: 'A 5-5 cycle shown to optimize HRV (Heart Rate Variability) and synchronize lung volume.',
    benefits: 'Lowers blood pressure, stimulates positive mood, and reduces test anxiety.',
    category: 'Heart Sync',
    color: 'blue'
  },
  {
    id: 'equal',
    name: 'Sama Vritti (Pranayama Equalizer)',
    inhale: 4,
    holdIn: 0,
    exhale: 4,
    holdOut: 0,
    description: 'Traditional equal-duration breathing that anchors sensory awareness and clears mental clutter.',
    benefits: 'Corrects erratic shallow breathing, clarifies cognitive focus, and builds stamina.',
    category: 'Pranayama',
    color: 'cyan'
  },
  {
    id: 'sigh',
    name: 'Physiological Sigh (Huberman Decompressor)',
    inhale: 4,
    holdIn: 1,
    exhale: 6,
    holdOut: 0,
    description: 'A rapid stress release method consisting of a deep inhale, an extra sip, and a long slow sigh.',
    benefits: 'The fastest biological hack to stop panic and clear accumulated carbon dioxide.',
    category: 'Rapid Calm',
    color: 'rose'
  },
  {
    id: 'cleansing',
    name: 'Cleansing Release Breathwork',
    inhale: 4,
    holdIn: 4,
    exhale: 8,
    holdOut: 0,
    description: 'A structural focus breath featuring gentle retention and double-length, slow exhalations.',
    benefits: 'Flushes out stale air, clears heavy chest pressure, and melts workplace frustration.',
    category: 'Recharge',
    color: 'teal'
  },
  {
    id: 'energize',
    name: 'Awake & Vitality Morning Charge',
    inhale: 6,
    holdIn: 0,
    exhale: 2,
    holdOut: 0,
    description: 'Features dynamic long inspiration followed by rapid snapping exhalations to stimulate the mind.',
    benefits: 'Activates somatic heat, raises low energy, and serves as an organic espresso replacement.',
    category: 'Vitality',
    color: 'amber'
  },
  {
    id: 'deepcalm',
    name: 'Deep Calm Integration Space',
    inhale: 5,
    holdIn: 2,
    exhale: 5,
    holdOut: 2,
    description: 'Slightly longer breathing with restorative holds at both ends to ease cerebral congestion.',
    benefits: 'Grounds cognitive balance, enhances creative thinking, and preps for major pitches.',
    category: 'Meditation',
    color: 'indigo'
  },
  {
    id: 'kettlebell',
    name: 'Core Power Somatic Breath',
    inhale: 2,
    holdIn: 1,
    exhale: 3,
    holdOut: 1,
    description: 'Athletic core-focused respiratory intervals that build somatic strength and center stability.',
    benefits: 'Realigns core muscle layers, improves diaphragmatic strength, and centers attention.',
    category: 'Somatic',
    color: 'orange'
  },
  {
    id: 'kubera',
    name: 'Kubera Intentional Pranayama',
    inhale: 3,
    holdIn: 3,
    exhale: 3,
    holdOut: 0,
    description: 'Rapid, locked three-second intervals believed to stimulate blood perfusion in the frontal lobe.',
    benefits: 'Sharpens deliberate focus, improves confidence, and anchors immediate intentions.',
    category: 'Abundance',
    color: 'lime'
  },
  {
    id: 'vagus',
    name: 'Vagus Somatic Grounding',
    inhale: 4,
    holdIn: 2,
    exhale: 6,
    holdOut: 2,
    description: 'An asymmetrical grounding breath designed to maximally trigger the parasympathetic vagal trunk.',
    benefits: 'Decelerates rapid heart rate, stabilizes gut stress, and restores a warm sense of safety.',
    category: 'Vagus Focus',
    color: 'fuchsia'
  },
  {
    id: 'kapalabhati',
    name: 'Kapalabhati (Skull Shining Purification)',
    inhale: 1,
    holdIn: 0,
    exhale: 1,
    holdOut: 0,
    description: 'Active rapid abdominal exhalations paired with effortless passive inhalations to cleanse airways.',
    benefits: 'Clears cranial sinuses, spikes oxygen perfusion, and wakes up sleepy brain centers.',
    category: 'Pranayama',
    color: 'sky'
  },
  {
    id: 'bhastrika',
    name: 'Bhastrika (Bellows Fire Engine)',
    inhale: 2,
    holdIn: 0,
    exhale: 2,
    holdOut: 0,
    description: 'Equal and forceful inhalation and exhalation that mimics a blacksmith’s bellows inflating.',
    benefits: 'Creates organic internal heat, stimulates abdominal organs, and relieves mental lethargy.',
    category: 'Vitality',
    color: 'red'
  },
  {
    id: 'anuloma',
    name: 'Anuloma Viloma (Nostril Balance)',
    inhale: 4,
    holdIn: 4,
    exhale: 8,
    holdOut: 0,
    description: 'Alternate nostril breathing with retention designed to balance left and right cerebral hemispheres.',
    benefits: 'Soothes nervous irritability, balances logical & creative energy, and lowers stress.',
    category: 'Brain Balance',
    color: 'purple'
  },
  {
    id: 'nadishodhana',
    name: 'Nadi Shodhana Channel Purifier',
    inhale: 5,
    holdIn: 5,
    exhale: 5,
    holdOut: 5,
    description: 'Deep energy channel purification using structured symmetric four-part breathing cycles.',
    benefits: 'Promotes complete system equilibrium, calms high-friction thoughts, and clears energetic blockages.',
    category: 'Meditation',
    color: 'teal'
  },
  {
    id: 'sheetali',
    name: 'Sheetali (Cooling Thermal Release)',
    inhale: 4,
    holdIn: 2,
    exhale: 4,
    holdOut: 0,
    description: 'Inhaling deeply through a rolled tongue, holding briefly, and exhaling softly through the nose.',
    benefits: 'Cools the physical body, calms anger or high temper, and reduces digestive heat.',
    category: 'De-Stress',
    color: 'cyan'
  },
  {
    id: 'bhramari',
    name: 'Bhramari (Humming Bee Calm)',
    inhale: 4,
    holdIn: 0,
    exhale: 8,
    holdOut: 0,
    description: 'Creating a resonant humming bee sound deep in the throat during long, slow exhalations.',
    benefits: 'Instantly calms agitated brainwaves, relaxes cranial tension, and self-soothes.',
    category: 'Rapid Calm',
    color: 'yellow'
  },
  {
    id: 'ujjayi',
    name: 'Ujjayi (Ocean Whispering Breath)',
    inhale: 5,
    holdIn: 0,
    exhale: 5,
    holdOut: 0,
    description: 'Slightly contracting the glottis to produce a soft whispering ocean wave sound in the throat.',
    benefits: 'Anchors attention during physical posture work, builds lung capacity, and induces tranquility.',
    category: 'Heart Sync',
    color: 'emerald'
  },
  {
    id: 'suryabhedana',
    name: 'Suryabhedana (Solar Vitality Inhale)',
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 0,
    description: 'Inhaling strictly through the right (pingala) solar nostril and exhaling through the left.',
    benefits: 'Stimulates physical vigor, increases sympathetic drive, and clears sluggishness.',
    category: 'Vitality',
    color: 'orange'
  },
  {
    id: 'chandrabhedana',
    name: 'Chandrabhedana (Lunar Mind Chillout)',
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 0,
    description: 'Inhaling strictly through the left (ida) lunar nostril and exhaling through the right.',
    benefits: 'Quiets racing thoughts, prompts immediate sleepiness, and releases built-up heat.',
    category: 'Deep Sleep',
    color: 'blue'
  },
  {
    id: 'kundalini',
    name: 'Pranic Spark Firebreath (Kundalini)',
    inhale: 1,
    holdIn: 1,
    exhale: 1,
    holdOut: 1,
    description: 'Rapid, lightweight rhythmic diaphragmatic pulses to move stagnant energy along the spine.',
    benefits: 'Sparks creative momentum, releases stored emotional blocks, and sharpens visual focus.',
    category: 'Recharge',
    color: 'pink'
  },
  {
    id: 'adhdfocus',
    name: 'ADHD Cognitive Focus Anchor',
    inhale: 6,
    holdIn: 3,
    exhale: 6,
    holdOut: 3,
    description: 'Symmetric long pacing with brief anchoring retentions to settle chaotic sensory input.',
    benefits: 'Improves active working memory, halts mental scanning, and deepens study performance.',
    category: 'Vagus Focus',
    color: 'indigo'
  },
  {
    id: 'creative',
    name: 'Divergent Flow Creative Expansion',
    inhale: 3,
    holdIn: 4,
    exhale: 5,
    holdOut: 2,
    description: 'Asymmetrical cycles featuring extended exhalations to stimulate relaxed, lateral thinking loops.',
    benefits: 'Facilitates creative brainstorming, unlocks visual design paths, and drops defensiveness.',
    category: 'Brain Balance',
    color: 'violet'
  },
  {
    id: 'anxietymelt',
    name: 'Acute Panic & Anxiety Melter',
    inhale: 2,
    holdIn: 0,
    exhale: 6,
    holdOut: 2,
    description: 'A brief gasping inhale followed immediately by a long, slow sighing mouth-exhalation.',
    benefits: 'Triggers absolute vagal brake, slows heart palpitation, and halts hyperventilating cycles.',
    category: 'De-Stress',
    color: 'rose'
  },
  {
    id: 'zenmonk',
    name: 'Traditional Zen Monks Breath',
    inhale: 7,
    holdIn: 2,
    exhale: 7,
    holdOut: 2,
    description: 'Extremely slow, deliberate intervals mimicking traditional zazen meditation masters.',
    benefits: 'Induces ultimate stillness, resets ego boundaries, and deepens profound self-awareness.',
    category: 'Meditation',
    color: 'indigo'
  },
  {
    id: 'tummo',
    name: 'Pranic Heat Resonator (Tummo Core)',
    inhale: 3,
    holdIn: 4,
    exhale: 3,
    holdOut: 0,
    description: 'Ancient Himalayan breathwork designed to trigger thermogenesis and release inner metabolic heat.',
    benefits: 'Raises cellular temperature, fortifies the immune system, and clears grogginess.',
    category: 'Tummo Core',
    color: 'rose'
  },
  {
    id: 'somaticgut',
    name: 'Somatic Gut-Brain Connector',
    inhale: 5,
    holdIn: 3,
    exhale: 6,
    holdOut: 1,
    description: 'Establishes direct bi-directional signaling between abdominal nerve plexuses and the brain.',
    benefits: 'Eases physical tension, reduces stomach butterflies, and centers intuition.',
    category: 'Vagus Focus',
    color: 'emerald'
  },
  {
    id: 'shield',
    name: 'Overwhelm Grounding Shield',
    inhale: 3,
    holdIn: 3,
    exhale: 7,
    holdOut: 2,
    description: 'Creates an immediate physiological barrier against intense environmental overload and loud sensory inputs.',
    benefits: 'Stabilizes fight-or-flight reactions, anchors personal space, and restores focus.',
    category: 'De-Stress',
    color: 'indigo'
  },
  {
    id: 'ignition',
    name: 'Morning Ignition Vitality Impulse',
    inhale: 5,
    holdIn: 1,
    exhale: 2,
    holdOut: 1,
    description: 'A swift, active respiratory jumpstart to oxygenate cerebral channels first thing in the morning.',
    benefits: 'Pumps fresh oxygen to executive brain regions and boosts focus.',
    category: 'Vitality',
    color: 'orange'
  },
  {
    id: 'perfreset',
    name: 'Mid-Day High-Performance Reset',
    inhale: 4,
    holdIn: 2,
    exhale: 4,
    holdOut: 2,
    description: 'Symmetric cognitive balancing block designed to offset the mid-afternoon screen fatigue slump.',
    benefits: 'Combats screen exhaustion, re-lubricates visual tracking, and boosts patience.',
    category: 'Brain Balance',
    color: 'cyan'
  },
  {
    id: 'solfeggio',
    name: 'Solfeggio Frequency Harmonic Sync',
    inhale: 5,
    holdIn: 5,
    exhale: 5,
    holdOut: 5,
    description: 'A perfectly resonant 4-part circle synchronizing bio-electric oscillations with natural frequencies.',
    benefits: 'Increases heart-lung coherence and delivers deep cellular calming.',
    category: 'Heart Sync',
    color: 'violet'
  },
  {
    id: 'silence',
    name: 'Transcendental Silence Anchor',
    inhale: 6,
    holdIn: 4,
    exhale: 8,
    holdOut: 4,
    description: 'Extremely slow breathing cycle with substantial holds to access quiet baseline awareness states.',
    benefits: 'Decelerates mental static, unlocks profound insights, and calms cortisol.',
    category: 'Meditation',
    color: 'blue'
  },
  {
    id: 'decompress',
    name: 'Deep Sensory Decompressor',
    inhale: 5,
    holdIn: 0,
    exhale: 7,
    holdOut: 3,
    description: 'A cooling, continuous breath that immediately decreases cerebral blood pressure spikes.',
    benefits: 'Calms temple tension, eases tight shoulder muscles, and stops racing thoughts.',
    category: 'Rapid Calm',
    color: 'teal'
  },
  {
    id: 'sleepway',
    name: 'Micro-Sleep Sleepway Loader',
    inhale: 4,
    holdIn: 6,
    exhale: 8,
    holdOut: 2,
    description: 'A powerful heavy respiratory formula designed to prep melatonin pathways for immediate deep sleep.',
    benefits: 'Flushes brain pathways of high-alert signals, prompting instant relaxation.',
    category: 'Deep Sleep',
    color: 'fuchsia'
  },
  {
    id: 'catalyst',
    name: 'Executive Decision Catalyst',
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 0,
    description: 'Sharply balanced, equal-length focus intervals to align immediate logical and tactical thinking.',
    benefits: 'Increases processing speed under tight deadlines and clears cognitive panic.',
    category: 'Brain Balance',
    color: 'lime'
  },
  {
    id: 'flush',
    name: 'Emotional Flush & Purge',
    inhale: 3,
    holdIn: 1,
    exhale: 5,
    holdOut: 3,
    description: 'Structured exhalations to actively dump stale, static somatic energy accumulated throughout the day.',
    benefits: 'Releases negative workspace stress and resets your mood baseline.',
    category: 'Recharge',
    color: 'pink'
  },
  {
    id: 'thirdeye',
    name: 'Pranayama Third-Eye Focus',
    inhale: 5,
    holdIn: 3,
    exhale: 5,
    holdOut: 3,
    description: 'A traditional advanced pranayama cycle that channels pranic energy directly up to the prefrontal cortex.',
    benefits: 'Stimulates clear visualization, enhances intuition, and improves logical focus.',
    category: 'Pranayama',
    color: 'teal'
  },
  {
    id: 'chest',
    name: 'Somatic Chest Release',
    inhale: 4,
    holdIn: 3,
    exhale: 6,
    holdOut: 0,
    description: 'Targeted rib-cage and intercostal expansion sequences to release physical tightness in the chest.',
    benefits: 'Enhances absolute lung capacity and physically relieves heavy tightness.',
    category: 'Somatic',
    color: 'amber'
  },
  {
    id: 'pulmonary',
    name: 'Endurance Pulmonary Stretcher',
    inhale: 6,
    holdIn: 6,
    exhale: 6,
    holdOut: 6,
    description: 'A super-symmetric heavy respiratory cycle to stretch deep diaphragmatic fibers and improve oxygen limits.',
    benefits: 'Optimizes oxygen absorption, relaxes deep intercostals, and builds stamina.',
    category: 'Somatic',
    color: 'amber'
  },
  {
    id: 'zazen',
    name: 'Zazen Deep Silence Integration',
    inhale: 8,
    holdIn: 2,
    exhale: 8,
    holdOut: 2,
    description: 'The ultimate slow zazen breathing masterclass to fully merge with the current moment.',
    benefits: 'Deepens profound self-awareness, reduces visual static, and unlocks serenity.',
    category: 'Meditation',
    color: 'emerald'
  }
];

// Custom GABIT Breathing Focus Game with 25 working presets + Custom Form Creator
function BreathingGame({ 
  addXp, 
  triggerConfetti, 
  playSynthSound,
  activeTechnique,
  setActiveTechnique
}: { 
  addXp: (xp: number, action: string) => void;
  triggerConfetti: (type: string) => void;
  playSynthSound: (freq: number, type: 'sine' | 'square' | 'triangle', dur: number) => void;
  activeTechnique: BreathingTechnique;
  setActiveTechnique: (tech: BreathingTechnique) => void;
}) {
  const [customTechniques, setCustomTechniques] = useState<BreathingTechnique[]>([]);
  const [showCreator, setShowCreator] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Form states for custom technique creation
  const [customName, setCustomName] = useState('');
  const [customInhale, setCustomInhale] = useState(4);
  const [customHoldIn, setCustomHoldIn] = useState(4);
  const [customExhale, setCustomExhale] = useState(4);
  const [customHoldOut, setCustomHoldOut] = useState(4);

  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<'In' | 'Hold' | 'Out' | 'Hold2'>('In');
  const [phaseProgress, setPhaseProgress] = useState(0); // 0 to 100
  const [timerLeft, setTimerLeft] = useState(60);
  const [sessionDuration, setSessionDuration] = useState(60);
  const [completedCycles, setCompletedCycles] = useState(0);

  const mainIntervalRef = useRef<any>(null);

  // Load persisted custom forms on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('custom_breathing_techniques');
      if (stored) {
        setCustomTechniques(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newTech: BreathingTechnique = {
      id: 'custom_' + Date.now(),
      name: customName.trim() + ' (Custom)',
      inhale: Math.max(1, customInhale),
      holdIn: Math.max(0, customHoldIn),
      exhale: Math.max(1, customExhale),
      holdOut: Math.max(0, customHoldOut),
      description: 'Your own custom breathing form configuration.',
      benefits: 'Tailored precisely to your breathing rhythm.',
      category: 'Custom',
      color: 'pink'
    };

    const updated = [...customTechniques, newTech];
    setCustomTechniques(updated);
    localStorage.setItem('custom_breathing_techniques', JSON.stringify(updated));

    setActiveTechnique(newTech);
    setCustomName('');
    setShowCreator(false);
    playSynthSound(587.33, 'sine', 0.25);
  };

  const handleRemoveCustom = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customTechniques.filter(t => t.id !== id);
    setCustomTechniques(updated);
    localStorage.setItem('custom_breathing_techniques', JSON.stringify(updated));
    if (activeTechnique.id === id) {
      setActiveTechnique(PRESETS[0]);
    }
    playSynthSound(220, 'sine', 0.2);
  };

  // Synthesize soft swells during breathing
  const playBreathingSwell = (isInhale: boolean, duration: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      // Slide frequency up for Inhale, down for Exhale
      const startFreq = isInhale ? 200 : 350;
      const endFreq = isInhale ? 350 : 200;

      osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + duration * 0.4);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Ignored
    }
  };

  const handleStart = () => {
    playSynthSound(523.25, 'sine', 0.35); // C5 Start chime
    setTimerLeft(sessionDuration);
    setCompletedCycles(0);
    setPhase('In');
    setPhaseProgress(0);
    setIsPlaying(true);
  };

  const handleStop = (finished = false) => {
    setIsPlaying(false);
    if (mainIntervalRef.current) {
      clearInterval(mainIntervalRef.current);
      mainIntervalRef.current = null;
    }

    if (finished) {
      playSynthSound(880, 'sine', 0.45); // Successful end chime
      triggerConfetti('normal');
      addXp(120, `Zen Breathing Coach Completed: ${activeTechnique.name}`);
    } else {
      playSynthSound(220, 'sine', 0.2);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      const tickRate = 100; // ms
      let elapsedPhaseMs = 0;
      let totalTicks = 0;
      let currentPhase: 'In' | 'Hold' | 'Out' | 'Hold2' = 'In';

      // Initial sound swell
      playBreathingSwell(true, activeTechnique.inhale);

      mainIntervalRef.current = setInterval(() => {
        totalTicks += 1;

        // Countdown second timer
        if (totalTicks % 10 === 0) {
          setTimerLeft(prev => {
            if (prev <= 1) {
              handleStop(true);
              return 0;
            }
            return prev - 1;
          });
        }

        // Stepper duration management
        elapsedPhaseMs += tickRate;
        
        let currentPhaseMaxMs = 4000;
        if (currentPhase === 'In') currentPhaseMaxMs = activeTechnique.inhale * 1000;
        else if (currentPhase === 'Hold') currentPhaseMaxMs = activeTechnique.holdIn * 1000;
        else if (currentPhase === 'Out') currentPhaseMaxMs = activeTechnique.exhale * 1000;
        else if (currentPhase === 'Hold2') currentPhaseMaxMs = activeTechnique.holdOut * 1000;

        const progress = Math.min((elapsedPhaseMs / currentPhaseMaxMs) * 100, 100);
        setPhaseProgress(progress);

        if (elapsedPhaseMs >= currentPhaseMaxMs) {
          elapsedPhaseMs = 0;
          setPhaseProgress(0);

          // Phase router state machine
          if (currentPhase === 'In') {
            if (activeTechnique.holdIn > 0) {
              currentPhase = 'Hold';
              setPhase('Hold');
              playSynthSound(440, 'triangle', 0.15); // middle hold beep
            } else {
              currentPhase = 'Out';
              setPhase('Out');
              playBreathingSwell(false, activeTechnique.exhale);
            }
          } else if (currentPhase === 'Hold') {
            currentPhase = 'Out';
            setPhase('Out');
            playBreathingSwell(false, activeTechnique.exhale);
          } else if (currentPhase === 'Out') {
            if (activeTechnique.holdOut > 0) {
              currentPhase = 'Hold2';
              setPhase('Hold2');
              playSynthSound(330, 'triangle', 0.15); // soft hold beep
            } else {
              currentPhase = 'In';
              setPhase('In');
              setCompletedCycles(c => c + 1);
              addXp(30, `Completed Breath Cycle (${activeTechnique.name})`);
              playBreathingSwell(true, activeTechnique.inhale);
            }
          } else {
            currentPhase = 'In';
            setPhase('In');
            setCompletedCycles(c => c + 1);
            addXp(30, `Completed Breath Cycle (${activeTechnique.name})`);
            playBreathingSwell(true, activeTechnique.inhale);
          }
        }
      }, tickRate);
    }

    return () => {
      if (mainIntervalRef.current) {
        clearInterval(mainIntervalRef.current);
        mainIntervalRef.current = null;
      }
    };
  }, [isPlaying, activeTechnique]);

  // Combine default presets and user-created custom techniques
  const allTechniques = [...PRESETS, ...customTechniques];

  // Colors mapping for styling the portal and active status glow
  const colorMap: Record<string, { ring: string, text: string, bg: string, glow: string }> = {
    emerald: { ring: 'border-emerald-500/50', text: 'text-emerald-400', bg: 'bg-emerald-950/20', glow: 'shadow-[0_0_35px_rgba(16,185,129,0.5)]' },
    violet: { ring: 'border-violet-500/50', text: 'text-violet-400', bg: 'bg-violet-950/20', glow: 'shadow-[0_0_35px_rgba(139,92,246,0.5)]' },
    blue: { ring: 'border-blue-500/50', text: 'text-blue-400', bg: 'bg-blue-950/20', glow: 'shadow-[0_0_35px_rgba(59,130,246,0.5)]' },
    cyan: { ring: 'border-cyan-500/50', text: 'text-cyan-400', bg: 'bg-cyan-950/20', glow: 'shadow-[0_0_35px_rgba(6,182,212,0.5)]' },
    rose: { ring: 'border-rose-500/50', text: 'text-rose-400', bg: 'bg-rose-950/20', glow: 'shadow-[0_0_35px_rgba(244,63,94,0.5)]' },
    teal: { ring: 'border-teal-500/50', text: 'text-teal-400', bg: 'bg-teal-950/20', glow: 'shadow-[0_0_35px_rgba(20,184,166,0.5)]' },
    amber: { ring: 'border-amber-500/50', text: 'text-amber-400', bg: 'bg-amber-950/20', glow: 'shadow-[0_0_35px_rgba(245,158,11,0.5)]' },
    indigo: { ring: 'border-indigo-500/50', text: 'text-indigo-400', bg: 'bg-indigo-950/20', glow: 'shadow-[0_0_35px_rgba(99,102,241,0.5)]' },
    orange: { ring: 'border-orange-500/50', text: 'text-orange-400', bg: 'bg-orange-950/20', glow: 'shadow-[0_0_35px_rgba(249,115,22,0.5)]' },
    lime: { ring: 'border-lime-500/50', text: 'text-lime-400', bg: 'bg-lime-950/20', glow: 'shadow-[0_0_35px_rgba(132,204,22,0.5)]' },
    fuchsia: { ring: 'border-fuchsia-500/50', text: 'text-fuchsia-400', bg: 'bg-fuchsia-950/20', glow: 'shadow-[0_0_35px_rgba(217,70,239,0.5)]' },
    pink: { ring: 'border-pink-500/50', text: 'text-pink-400', bg: 'bg-pink-950/20', glow: 'shadow-[0_0_35px_rgba(236,72,153,0.5)]' }
  };

  const scheme = colorMap[activeTechnique.color] || colorMap.emerald;

  // Circle scaling calculation for visual breath
  let scale = 1.0;
  let shadowStr = scheme.glow;
  if (isPlaying) {
    if (phase === 'In') {
      scale = 1.0 + (phaseProgress / 100) * 0.6; // grows from 1 to 1.6
    } else if (phase === 'Hold') {
      scale = 1.6;
    } else if (phase === 'Out') {
      scale = 1.6 - (phaseProgress / 100) * 0.6; // shrinks from 1.6 to 1
    } else {
      scale = 1.0;
    }
  }

  // Get current phase seconds count
  let currentPhaseMaxSec = 4;
  if (phase === 'In') currentPhaseMaxSec = activeTechnique.inhale;
  else if (phase === 'Hold') currentPhaseMaxSec = activeTechnique.holdIn;
  else if (phase === 'Out') currentPhaseMaxSec = activeTechnique.exhale;
  else if (phase === 'Hold2') currentPhaseMaxSec = activeTechnique.holdOut;

  const currentPhaseSecondsLeft = (currentPhaseMaxSec * (1 - phaseProgress / 100)).toFixed(1);

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between select-none">
      
      {/* Top Coach Ribbon Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-neutral-950 p-4 border border-neutral-900 rounded-2xl gap-4">
        <div className="flex-1">
          <span className="text-[10px] uppercase tracking-widest bg-gradient-to-r from-neutral-800 to-neutral-700 text-white font-black px-2.5 py-1 rounded-full shadow border border-neutral-600 inline-block mb-1.5">
            GABIT Premium Mind
          </span>
          <h3 className="text-sm font-black flex items-center gap-1.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(16,185,129,0.35)]">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" /> Zen Breathe Focus Coach
          </h3>
          <p className="text-[10px] text-neutral-400">Increase oxygenation, de-escalate anxiety, and reset mental clarity in real-time.</p>
        </div>

        {/* Action controls (Custom creation toggle, Technique selector) */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Preset selector dropdown trigger */}
          <div className="relative w-full sm:w-64">
            <button
              disabled={isPlaying}
              onClick={() => {
                setShowDropdown(!showDropdown);
                setShowCreator(false);
                playSynthSound(440, 'sine', 0.05);
              }}
              className="w-full bg-neutral-900 border border-neutral-800 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between hover:border-neutral-700 disabled:opacity-50 transition-all cursor-pointer text-left"
            >
              <span className="truncate">{activeTechnique.name}</span>
              <ChevronDown className={`w-4 h-4 text-neutral-400 transition-all ${showDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Premium dropdown list */}
            {showDropdown && (
              <div className="absolute top-11 right-0 w-full sm:w-72 bg-neutral-950 border border-neutral-850 rounded-2xl shadow-2xl z-50 p-2 space-y-1 max-h-80 overflow-y-auto custom-scrollbar">
                <div className="p-2 border-b border-neutral-900 flex justify-between items-center">
                  <span className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">Select Breathing Form ({allTechniques.length})</span>
                  <button
                    onClick={() => {
                      setShowCreator(true);
                      setShowDropdown(false);
                      playSynthSound(523.25, 'sine', 0.1);
                    }}
                    className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> New Form
                  </button>
                </div>
                {allTechniques.map((t) => {
                  const isActive = activeTechnique.id === t.id;
                  const isCustom = t.id.startsWith('custom_') && t.id !== 'custom_default';
                  return (
                    <div
                      key={t.id}
                      onClick={() => {
                        setActiveTechnique(t);
                        setShowDropdown(false);
                        playSynthSound(330, 'sine', 0.1);
                      }}
                      className={`group w-full flex items-start gap-2.5 p-2 rounded-xl text-left cursor-pointer transition-all ${
                        isActive 
                          ? 'bg-neutral-900 border border-neutral-800' 
                          : 'hover:bg-neutral-900/40'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        t.color === 'emerald' ? 'bg-emerald-500' :
                        t.color === 'violet' ? 'bg-violet-500' :
                        t.color === 'blue' ? 'bg-blue-500' :
                        t.color === 'cyan' ? 'bg-cyan-500' :
                        t.color === 'rose' ? 'bg-rose-500' :
                        t.color === 'teal' ? 'bg-teal-500' :
                        t.color === 'amber' ? 'bg-amber-500' :
                        t.color === 'indigo' ? 'bg-indigo-500' :
                        t.color === 'orange' ? 'bg-orange-500' :
                        t.color === 'lime' ? 'bg-lime-500' :
                        t.color === 'fuchsia' ? 'bg-fuchsia-500' : 'bg-pink-500'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-white truncate">{t.name}</span>
                          {isActive && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                        </div>
                        <span className="text-[9px] text-neutral-500 block leading-none mt-0.5">
                          Timing: {t.inhale}s In - {t.holdIn}s Hold - {t.exhale}s Out {t.holdOut > 0 ? `- ${t.holdOut}s Hold` : ''}
                        </span>
                        <span className="text-[9px] text-neutral-400 truncate block mt-1 leading-snug">{t.description}</span>
                      </div>
                      
                      {isCustom && (
                        <button
                          onClick={(e) => handleRemoveCustom(t.id, e)}
                          className="text-neutral-600 hover:text-red-400 p-1 rounded-md transition-all self-center ml-1 font-bold"
                          title="Delete Custom Form"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Technique detail summary ribbon */}
      <div className="bg-neutral-950/60 p-3 rounded-2xl border border-neutral-900 text-xs text-left grid grid-cols-1 sm:grid-cols-3 gap-2 text-neutral-400">
        <div>
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block mb-0.5">Target Benefit</span>
          <span className="text-white font-semibold flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-indigo-400" /> {activeTechnique.benefits}
          </span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block mb-0.5">Category & Flow</span>
          <span className="text-white font-semibold">
            ✨ {activeTechnique.category} ({activeTechnique.inhale} - {activeTechnique.holdIn} - {activeTechnique.exhale} - {activeTechnique.holdOut})
          </span>
        </div>
        <div className="flex items-center sm:justify-end gap-2">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block sm:hidden">Session Length</span>
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest hidden sm:block">Session Timer</span>
          <div className="flex bg-neutral-900 border border-neutral-850 p-1 rounded-xl">
            {[30, 60, 120, 300].map(d => (
              <button
                key={d}
                disabled={isPlaying}
                onClick={() => {
                  setSessionDuration(d);
                  setTimerLeft(d);
                  playSynthSound(330, 'sine', 0.05);
                }}
                className={`px-2 py-1 text-[9px] font-black rounded-lg transition-all cursor-pointer ${
                  sessionDuration === d 
                    ? 'bg-neutral-800 text-white shadow' 
                    : 'text-neutral-500 hover:text-neutral-300 disabled:opacity-50'
                }`}
              >
                {d === 30 ? '30s' : d === 60 ? '1m' : d === 120 ? '2m' : '5m'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CUSTOM FORM CREATOR PANEL */}
      <AnimatePresence>
        {showCreator && (
          <motion.form
            onSubmit={handleSaveCustom}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-neutral-900/80 border border-neutral-850 rounded-2xl p-5 text-left space-y-4 overflow-hidden z-20 relative"
          >
            <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
              <h4 className="text-xs font-extrabold text-white flex items-center gap-2 uppercase tracking-wider">
                <Sliders className="w-4 h-4 text-emerald-400" /> Create Custom Breathing Form
              </h4>
              <button
                type="button"
                onClick={() => {
                  setShowCreator(false);
                  playSynthSound(220, 'sine', 0.05);
                }}
                className="text-[10px] text-neutral-500 hover:text-white"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Form Name Input */}
              <div className="sm:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Breathing Form Name</label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Tension Melting, Deep Focus, Calm Heart"
                  className="w-full bg-neutral-950 text-white border border-neutral-800 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:border-emerald-500/50"
                />
              </div>

              {/* Sliders for Inhale, Hold In, Exhale, Hold Out */}
              <div className="space-y-1.5 bg-neutral-950 p-3 rounded-xl border border-neutral-900">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-emerald-400">1. INHALE DURATION</span>
                  <span className="text-white">{customInhale} seconds</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  value={customInhale}
                  onChange={(e) => setCustomInhale(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1.5 bg-neutral-950 p-3 rounded-xl border border-neutral-900">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-amber-400">2. RETENTION HOLD (IN)</span>
                  <span className="text-white">{customHoldIn} seconds</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="12"
                  value={customHoldIn}
                  onChange={(e) => setCustomHoldIn(parseInt(e.target.value))}
                  className="w-full accent-amber-500 h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1.5 bg-neutral-950 p-3 rounded-xl border border-neutral-900">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-blue-400">3. EXHALE DURATION</span>
                  <span className="text-white">{customExhale} seconds</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  value={customExhale}
                  onChange={(e) => setCustomExhale(parseInt(e.target.value))}
                  className="w-full accent-blue-500 h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1.5 bg-neutral-950 p-3 rounded-xl border border-neutral-900">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-violet-400">4. POST-EXHALE HOLD (OUT)</span>
                  <span className="text-white">{customHoldOut} seconds</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="12"
                  value={customHoldOut}
                  onChange={(e) => setCustomHoldOut(parseInt(e.target.value))}
                  className="w-full accent-violet-500 h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow border border-white/10"
            >
              <Plus className="w-4 h-4" /> Save & Activate Custom Form
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Main Interactive Screen with Expanding Orb */}
      <div className="flex-1 min-h-[310px] flex flex-col items-center justify-center p-6 bg-neutral-950 rounded-3xl border border-neutral-900 relative overflow-hidden">
        
        {/* Ambient grid system or subtle flow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/5 via-transparent to-blue-500/5 rounded-3xl pointer-events-none" />

        {isPlaying ? (
          <div className="space-y-8 w-full max-w-sm text-center relative z-10 flex flex-col items-center justify-center">
            {/* Top metrics dashboard */}
            <div className="flex justify-between items-center px-2 w-full">
              <span className="text-[10px] text-neutral-500 font-mono">TIMER LEFT: {timerLeft}s</span>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${scheme.text} font-mono animate-pulse`}>
                CYCLE IN PROGRESS
              </span>
              <span className="text-[10px] text-neutral-500 font-mono">CYCLES: {completedCycles} (+{completedCycles * 30} XP)</span>
            </div>

            {/* Glowing Instruction Text Header */}
            <div className="space-y-1 h-12 flex flex-col justify-center text-center">
              <motion.h4
                key={phase}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-xl font-extrabold tracking-tight uppercase ${scheme.text}`}
              >
                {phase === 'In' ? 'Breathe In...' :
                 phase === 'Hold' ? 'Hold Breath...' :
                 phase === 'Out' ? 'Breathe Out...' : 'Hold (Empty)...'}
              </motion.h4>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black">
                {phase === 'In' ? 'Feel the expansion' :
                 phase === 'Hold' ? 'Absorb stillness' :
                 phase === 'Out' ? 'Release tension' : 'Stay hollow & calm'}
              </p>
            </div>

            {/* The Breathing Portal (Expands and contracts physically!) */}
            <div className="relative w-44 h-44 flex items-center justify-center">
              {/* Outer halo layer */}
              <div className={`absolute inset-0 rounded-full border border-neutral-850 scale-[1.6] pointer-events-none`}>
                {/* Radial tick marks */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-neutral-800 rounded-full"
                    style={{
                      transform: `rotate(${i * 30}deg) translate(0, -112px)`
                    }}
                  />
                ))}
              </div>

              {/* Glowing Interactive Sphere */}
              <motion.div
                className={`w-32 h-32 rounded-full flex flex-col items-center justify-center border-2 ${scheme.ring} ${scheme.bg} ${shadowStr} transition-colors duration-500`}
                animate={{
                  scale,
                  boxShadow: isPlaying ? undefined : "0 0 15px rgba(255,255,255,0.02)"
                }}
                transition={{
                  type: "spring",
                  damping: 25,
                  stiffness: 90
                }}
              >
                {/* Timer details inside sphere */}
                <span className="text-3xl font-black text-white font-mono tracking-tighter block">
                  {currentPhaseSecondsLeft}s
                </span>
                <span className="text-[8px] uppercase tracking-widest text-neutral-400 font-bold leading-none mt-1">
                  {phase === 'In' ? 'Inhale' :
                   phase === 'Hold' ? 'Retain' :
                   phase === 'Out' ? 'Exhale' : 'Hold Out'}
                </span>
              </motion.div>

              {/* Concentric expanding ripples while breathing */}
              {phase === 'In' && (
                <motion.div
                  className={`absolute inset-0 rounded-full border-2 ${scheme.ring} opacity-40 pointer-events-none`}
                  animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
                  transition={{ duration: activeTechnique.inhale, repeat: Infinity, ease: "linear" }}
                />
              )}
              {phase === 'Out' && (
                <motion.div
                  className={`absolute inset-0 rounded-full border-2 ${scheme.ring} opacity-40 pointer-events-none`}
                  animate={{ scale: [1.8, 0.8], opacity: [0, 0.5, 0] }}
                  transition={{ duration: activeTechnique.exhale, repeat: Infinity, ease: "linear" }}
                />
              )}
            </div>

            {/* Stage lights visualization */}
            <div className="flex gap-4 bg-neutral-900 px-6 py-2.5 rounded-full border border-neutral-850 text-[10px] font-black tracking-wider uppercase text-neutral-500 mt-2">
              <div className={`flex items-center gap-1.5 ${phase === 'In' ? 'text-emerald-400' : ''}`}>
                <div className={`w-2 h-2 rounded-full ${phase === 'In' ? 'bg-emerald-400 animate-ping' : 'bg-neutral-800'}`} /> Inhale
              </div>
              {activeTechnique.holdIn > 0 && (
                <div className={`flex items-center gap-1.5 ${phase === 'Hold' ? 'text-amber-400' : ''}`}>
                  <div className={`w-2 h-2 rounded-full ${phase === 'Hold' ? 'bg-amber-400 animate-ping' : 'bg-neutral-800'}`} /> Hold
                </div>
              )}
              <div className={`flex items-center gap-1.5 ${phase === 'Out' ? 'text-blue-400' : ''}`}>
                <div className={`w-2 h-2 rounded-full ${phase === 'Out' ? 'bg-blue-400 animate-ping' : 'bg-neutral-800'}`} /> Exhale
              </div>
              {activeTechnique.holdOut > 0 && (
                <div className={`flex items-center gap-1.5 ${phase === 'Hold2' ? 'text-violet-400' : ''}`}>
                  <div className={`w-2 h-2 rounded-full ${phase === 'Hold2' ? 'bg-violet-400 animate-ping' : 'bg-neutral-800'}`} /> Hold Empty
                </div>
              )}
            </div>

            <button
              onClick={() => handleStop(false)}
              className="px-6 py-2 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-400 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Square className="w-3.5 h-3.5 text-neutral-400" /> Abort Practice
            </button>
          </div>
        ) : (
          <div className="text-center space-y-6 max-w-sm relative z-10 py-6">
            <div className={`w-16 h-16 rounded-full ${scheme.bg} border ${scheme.ring} flex items-center justify-center text-3xl mx-auto shadow-2xl`}>
              🧘
            </div>
            
            <div className="space-y-1">
              <span className={`text-[10px] font-black uppercase tracking-widest ${scheme.text}`}>
                {activeTechnique.category}
              </span>
              <h4 className="text-base font-bold text-white">{activeTechnique.name}</h4>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-xs">
                {activeTechnique.description} This practice takes exactly <strong>{sessionDuration} seconds</strong>. Sync your flow and let's steady your cognitive nerves.
              </p>
            </div>

            <div className="flex gap-2.5 w-full items-center">
              <button
                onClick={handleStart}
                className={`flex-1 relative overflow-hidden group/btn ${scheme.bg.replace('/20', '') || 'bg-emerald-600'} hover:brightness-110 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] text-white text-xs font-bold py-3.5 px-6 rounded-xl shadow-2xl flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/20 active:scale-[0.98]`}
              >
                <Play className="w-4 h-4 fill-current transition-transform duration-300 group-hover/btn:scale-110" /> 
                <span className="font-extrabold">Start Focus Session ({sessionDuration}s)</span>
                {/* Custom sliding sheen overlay */}
                <span className="absolute inset-0 w-[50%] bg-white/10 skew-x-12 -translate-x-[150%] transition-transform duration-1000 ease-out group-hover/btn:translate-x-[250%]" />
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setShowCreator(true);
                  setShowDropdown(false);
                  playSynthSound(392, 'sine', 0.1);
                }}
                className="bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white px-4.5 py-3.5 rounded-xl border border-neutral-800 text-xs font-bold transition-all cursor-pointer active:scale-95 flex items-center justify-center gap-1.5"
                title="Create custom formula"
              >
                <Sliders className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Interactive Zen Sandbox & Focus Mini-Games
function ZenSandboxGames({
  addXp,
  triggerConfetti,
  playSynthSound
}: {
  addXp: (xp: number, action: string) => void;
  triggerConfetti: (type: string) => void;
  playSynthSound: (freq: number, type: 'sine' | 'square' | 'triangle', dur: number) => void;
}) {
  const [activeTab, setActiveTab] = useState<'sand' | 'hrv' | 'sequencer' | 'gratitude' | 'vagal'>('sand');

  // 1. Sand Garden State
  const [sandGrid, setSandGrid] = useState<string[]>(Array(36).fill('░░'));
  const [rakeCount, setRakeCount] = useState(0);

  const rakeCell = (idx: number) => {
    if (sandGrid[idx] !== '🌀') {
      const newGrid = [...sandGrid];
      newGrid[idx] = '🌀';
      setSandGrid(newGrid);
      setRakeCount(c => c + 1);
      playSynthSound(528 + (idx * 10), 'sine', 0.1);
      
      const filledCount = newGrid.filter(c => c === '🌀').length;
      if (filledCount === 36) {
        addXp(120, "Zen Landscaping Masterpiece Completed");
        triggerConfetti("normal");
        playSynthSound(880, 'sine', 0.5);
      } else if (filledCount % 9 === 0) {
        addXp(15, `Raked Zen Garden Path (${filledCount}/36)`);
      }
    }
  };

  const clearSand = () => {
    setSandGrid(Array(36).fill('░░'));
    setRakeCount(0);
    playSynthSound(396, 'sine', 0.3);
  };

  // 2. HRV Sync Game State
  const [targetBeatTime, setTargetBeatTime] = useState<number>(Date.now());
  const [hrvScore, setHrvScore] = useState(0);
  const [lastRating, setLastRating] = useState<'PERFECT' | 'GOOD' | 'EARLY' | 'LATE' | 'NONE'>('NONE');
  const [pulseScale, setPulseScale] = useState(1.0);
  const [beatCount, setBeatCount] = useState(0);

  useEffect(() => {
    let timer: any;
    if (activeTab === 'hrv') {
      const pulseLoop = () => {
        setTargetBeatTime(Date.now());
        setPulseScale(1.4);
        playSynthSound(82.41, 'sine', 0.15); // Low E2 note
        setTimeout(() => {
          setPulseScale(1.0);
        }, 250);
        setBeatCount(b => b + 1);
        timer = setTimeout(pulseLoop, 1500); // 1.5s interval
      };
      timer = setTimeout(pulseLoop, 800);
    }
    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleHrvTap = () => {
    const tapTime = Date.now();
    const diff = Math.abs(tapTime - targetBeatTime);
    
    let rating: 'PERFECT' | 'GOOD' | 'EARLY' | 'LATE' = 'LATE';
    let addedScore = 0;
    let xpAwarded = 0;

    if (diff < 150) {
      rating = 'PERFECT';
      addedScore = 120;
      xpAwarded = 20;
      playSynthSound(528, 'sine', 0.15);
    } else if (diff < 320) {
      rating = 'GOOD';
      addedScore = 60;
      xpAwarded = 10;
      playSynthSound(440, 'sine', 0.1);
    } else {
      rating = tapTime < targetBeatTime ? 'EARLY' : 'LATE';
      addedScore = 15;
      playSynthSound(220, 'sine', 0.08);
    }

    setLastRating(rating);
    setHrvScore(s => s + addedScore);
    if (xpAwarded > 0) {
      addXp(xpAwarded, `HRV Resonant Beat Sync (${rating})`);
    }
  };

  // 3. Solfeggio Sequencer State
  const [seqGrid, setSeqGrid] = useState<boolean[][]>([
    [false, false, false, false], // 528Hz
    [false, false, false, false], // 417Hz
    [false, false, false, false], // 396Hz
    [false, false, false, false]  // 639Hz
  ]);
  const [seqActive, setSeqActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const freqMap = [528, 417, 396, 639];
  const rowNames = ['528Hz Transformation', '417Hz Change', '396Hz Liberation', '639Hz Connection'];

  const toggleSeqCell = (rowIdx: number, colIdx: number) => {
    const newGrid = seqGrid.map((row, r) => 
      row.map((cell, c) => r === rowIdx && c === colIdx ? !cell : cell)
    );
    setSeqGrid(newGrid);
    playSynthSound(freqMap[rowIdx], 'sine', 0.15);
    addXp(2, "Programmed Solfeggio Sequencer Node");
  };

  useEffect(() => {
    let timer: any;
    if (seqActive && activeTab === 'sequencer') {
      const tick = () => {
        setCurrentStep(step => {
          const nextStep = (step + 1) % 4;
          seqGrid.forEach((row, rowIdx) => {
            if (row[nextStep]) {
              playSynthSound(freqMap[rowIdx], 'sine', 0.35);
            }
          });
          return nextStep;
        });
        timer = setTimeout(tick, 450);
      };
      timer = setTimeout(tick, 450);
    }
    return () => clearTimeout(timer);
  }, [seqActive, seqGrid, activeTab]);

  // 4. Gratitude Words State
  const GRATITUDE_WORDS = [
    { word: 'PEACE', x: '10%', y: '15%', color: 'text-emerald-400' },
    { word: 'GRATITUDE', x: '55%', y: '25%', color: 'text-violet-400' },
    { word: 'STILLNESS', x: '25%', y: '65%', color: 'text-blue-400' },
    { word: 'PATIENCE', x: '70%', y: '70%', color: 'text-amber-400' },
    { word: 'CLARITY', x: '5%', y: '45%', color: 'text-cyan-400' },
    { word: 'RESILIENCE', x: '45%', y: '50%', color: 'text-pink-400' },
    { word: 'JOY', x: '35%', y: '10%', color: 'text-teal-400' },
  ];
  const [gratitudeWords, setGratitudeWords] = useState(GRATITUDE_WORDS);
  const [auraLevel, setAuraLevel] = useState(0);
  const [auraComplete, setAuraComplete] = useState(false);

  const collectWord = (word: string) => {
    if (auraLevel < 100) {
      setAuraLevel(prev => {
        const next = Math.min(prev + 15, 100);
        if (next === 100 && !auraComplete) {
          setAuraComplete(true);
          addXp(150, "Shield of Gratitude Fully Charged!");
          triggerConfetti("normal");
          playSynthSound(963, 'sine', 0.5);
        }
        return next;
      });
      playSynthSound(396 + (auraLevel * 4), 'sine', 0.15);
      addXp(10, `Embraced Focus Thought: ${word}`);

      setGratitudeWords(prev => prev.filter(w => w.word !== word));
      setTimeout(() => {
        const matchingWord = GRATITUDE_WORDS.find(w => w.word === word);
        if (matchingWord) {
          const randX = Math.floor(Math.random() * 80) + '%';
          const randY = Math.floor(Math.random() * 75) + '%';
          setGratitudeWords(old => [...old, { ...matchingWord, x: randX, y: randY }]);
        }
      }, 1500);
    }
  };

  const resetGratitude = () => {
    setAuraLevel(0);
    setAuraComplete(false);
    setGratitudeWords(GRATITUDE_WORDS);
    playSynthSound(220, 'sine', 0.2);
  };

  return (
    <div className="p-5 bg-neutral-900/40 border border-neutral-900 rounded-3xl space-y-4 flex flex-col h-full min-h-[480px]">
      {/* Mini-Tabs Header */}
      <div className="flex justify-between items-center border-b border-neutral-900 pb-2 flex-wrap gap-2">
        <span className="text-[10px] text-[#8B5CF6] font-extrabold uppercase tracking-widest flex items-center gap-1">
          🎮 Zen Sandbox Games
        </span>
        <span className="text-[8px] px-1.5 py-0.2 rounded bg-neutral-950 font-mono text-neutral-400">
          Interactive
        </span>
      </div>

      {/* Mini Navigation Bar */}
      <div className="grid grid-cols-5 gap-1 bg-neutral-950 p-1 rounded-xl border border-neutral-850">
        <button
          onClick={() => { playSynthSound(330, 'sine', 0.05); setActiveTab('sand'); }}
          className={`py-1.5 rounded-lg text-[9px] font-bold text-center transition-all cursor-pointer ${
            activeTab === 'sand' ? 'bg-emerald-600 text-white' : 'text-neutral-500 hover:text-neutral-300'
          }`}
          title="Zen Sand Garden"
        >
          🏜️ Sand
        </button>
        <button
          onClick={() => { playSynthSound(330, 'sine', 0.05); setActiveTab('hrv'); }}
          className={`py-1.5 rounded-lg text-[9px] font-bold text-center transition-all cursor-pointer ${
            activeTab === 'hrv' ? 'bg-rose-600 text-white' : 'text-neutral-500 hover:text-neutral-300'
          }`}
          title="HRV Heart Sync Matcher"
        >
          💓 Pulse
        </button>
        <button
          onClick={() => { playSynthSound(330, 'sine', 0.05); setActiveTab('sequencer'); }}
          className={`py-1.5 rounded-lg text-[9px] font-bold text-center transition-all cursor-pointer ${
            activeTab === 'sequencer' ? 'bg-blue-600 text-white' : 'text-neutral-500 hover:text-neutral-300'
          }`}
          title="Solfeggio Soundbath"
        >
          ✨ Sound
        </button>
        <button
          onClick={() => { playSynthSound(330, 'sine', 0.05); setActiveTab('gratitude'); }}
          className={`py-1.5 rounded-lg text-[9px] font-bold text-center transition-all cursor-pointer ${
            activeTab === 'gratitude' ? 'bg-violet-600 text-white' : 'text-neutral-500 hover:text-neutral-300'
          }`}
          title="Gratitude Shield"
        >
          💭 Vibe
        </button>
        <button
          onClick={() => { playSynthSound(330, 'sine', 0.05); setActiveTab('vagal'); }}
          className={`py-1.5 rounded-lg text-[9px] font-bold text-center transition-all cursor-pointer ${
            activeTab === 'vagal' ? 'bg-amber-600 text-white' : 'text-neutral-500 hover:text-neutral-300'
          }`}
          title="Vagal Physiology Coach"
        >
          🌸 Info
        </button>
      </div>

      {/* Mini Game Body */}
      <div className="flex-1 flex flex-col justify-between">
        
        {/* Game 1: Zen Sand Garden */}
        {activeTab === 'sand' && (
          <div className="space-y-3 flex-1 flex flex-col justify-between animate-in fade-in duration-200">
            <div>
              <h5 className="text-[11px] font-bold text-white flex items-center gap-1.5">
                🏜️ Zen Sand Raker Garden
              </h5>
              <p className="text-[9px] text-neutral-400 leading-normal">
                Click or drag across the grid cells below to rake lines into the sacred sand. Achieve complete layout peace.
              </p>
            </div>

            {/* 6x6 Interactive Grid */}
            <div className="grid grid-cols-6 gap-1.5 p-2 bg-amber-950/10 border border-amber-900/20 rounded-2xl mx-auto w-full max-w-[220px]">
              {sandGrid.map((cell, idx) => (
                <button
                  key={idx}
                  onMouseEnter={(e) => { if (e.buttons === 1) rakeCell(idx); }}
                  onClick={() => rakeCell(idx)}
                  className={`aspect-square rounded-md flex items-center justify-center text-[10px] font-mono transition-all duration-300 cursor-pointer ${
                    cell === '🌀' 
                      ? 'bg-amber-600/30 text-amber-300 border border-amber-500/30 scale-105 rotate-12' 
                      : 'bg-neutral-950/60 hover:bg-neutral-900 border border-neutral-850 text-neutral-600'
                  }`}
                >
                  {cell}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[9px] font-bold text-neutral-400">
                🌱 Rake strokes: <strong className="text-emerald-400">{rakeCount}</strong>
              </span>
              <button
                onClick={clearSand}
                className="px-2 py-1 text-[9px] bg-neutral-950 hover:bg-neutral-900 text-neutral-300 border border-neutral-850 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95"
              >
                Clear Garden
              </button>
            </div>
          </div>
        )}

        {/* Game 2: HRV Heart Sync Matcher */}
        {activeTab === 'hrv' && (
          <div className="space-y-4 flex-1 flex flex-col justify-between animate-in fade-in duration-200">
            <div>
              <h5 className="text-[11px] font-bold text-white flex items-center gap-1.5">
                💓 HRV Pulse-Matching Target
              </h5>
              <p className="text-[9px] text-neutral-400 leading-normal">
                Synchronize tactile motor responses with physiological flow. Click <strong>TAP SYNC</strong> at peak contraction.
              </p>
            </div>

            {/* Animated Pulsing Heart Canvas */}
            <div className="flex flex-col items-center justify-center p-4 bg-neutral-950/50 border border-neutral-850 rounded-2xl relative overflow-hidden h-32">
              <div 
                style={{ transform: `scale(${pulseScale})` }} 
                className="w-12 h-12 rounded-full bg-rose-500/20 border border-rose-500/50 flex items-center justify-center text-rose-400 text-xl transition-all duration-150 shadow-[0_0_20px_rgba(244,63,94,0.3)]"
              >
                ❤️
              </div>
              <span className="text-[8px] font-mono text-neutral-500 mt-2">
                Beating intervals: 1.5s
              </span>
            </div>

            {/* TAP button and ratings */}
            <div className="space-y-2">
              <button
                onClick={handleHrvTap}
                className="w-full py-2 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white text-[10px] font-black uppercase rounded-xl shadow shadow-rose-950 border border-rose-500 cursor-pointer transition-all active:scale-95"
              >
                🎯 Tap to Match Rate
              </button>
              
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-neutral-400">
                  Resonance score: <strong className="text-rose-400">{hrvScore}</strong>
                </span>
                <span className={`font-black uppercase text-[10px] tracking-widest px-1.5 py-0.5 rounded ${
                  lastRating === 'PERFECT' ? 'text-green-400 bg-green-950/20' :
                  lastRating === 'GOOD' ? 'text-blue-400 bg-blue-950/20' :
                  lastRating === 'EARLY' ? 'text-amber-400 bg-amber-950/20' :
                  lastRating === 'LATE' ? 'text-orange-400 bg-orange-950/20' : 'text-neutral-500'
                }`}>
                  {lastRating}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Game 3: Solfeggio Soundbath Sequencer */}
        {activeTab === 'sequencer' && (
          <div className="space-y-3 flex-1 flex flex-col justify-between animate-in fade-in duration-200">
            <div>
              <h5 className="text-[11px] font-bold text-white flex items-center gap-1.5">
                ✨ Solfeggio Sequencer Board
              </h5>
              <p className="text-[9px] text-neutral-400 leading-normal">
                Create therapeutic chord patterns. Grid steps loop continuously when active.
              </p>
            </div>

            {/* Matrix Board */}
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-1 mx-auto w-full max-w-[200px]">
                {seqGrid.map((row, rowIdx) => (
                  <div key={rowIdx} className="contents">
                    {row.map((active, colIdx) => {
                      const isCurrentStep = colIdx === currentStep && seqActive;
                      return (
                        <button
                          key={`${rowIdx}-${colIdx}`}
                          onClick={() => toggleSeqCell(rowIdx, colIdx)}
                          className={`aspect-square rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all ${
                            active 
                              ? 'bg-blue-600/30 text-blue-300 border border-blue-500' 
                              : isCurrentStep 
                              ? 'bg-neutral-800 border border-neutral-700 text-neutral-300' 
                              : 'bg-neutral-950/60 border border-neutral-850 hover:bg-neutral-900 text-neutral-700'
                          }`}
                          title={`${rowNames[rowIdx]} Step ${colIdx + 1}`}
                        >
                          <span className="text-[9px] font-mono font-bold">{freqMap[rowIdx]}</span>
                          <span className={`w-1 h-1 rounded-full mt-0.5 ${active ? 'bg-blue-400 animate-pulse' : 'bg-transparent'}`} />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Steps indicators */}
              <div className="flex justify-center gap-4.5 text-[8px] font-mono text-neutral-500 max-w-[200px] mx-auto">
                {[1, 2, 3, 4].map((step, idx) => (
                  <span key={step} className={currentStep === idx && seqActive ? 'text-blue-400 font-extrabold' : ''}>
                    S{step}
                  </span>
                ))}
              </div>
            </div>

            {/* Start/Stop Sequencer */}
            <button
              onClick={() => {
                setSeqActive(!seqActive);
                playSynthSound(528, 'sine', 0.25);
              }}
              className={`w-full py-2 text-[10px] font-black uppercase tracking-wider rounded-xl cursor-pointer transition-all active:scale-95 border ${
                seqActive 
                  ? 'bg-blue-600 border-blue-500 text-white shadow shadow-blue-950' 
                  : 'bg-neutral-950 border-neutral-850 text-neutral-400 hover:text-white'
              }`}
            >
              {seqActive ? '⏹️ Pause Sequence' : '▶️ Trigger Sound Bath'}
            </button>
          </div>
        )}

        {/* Game 4: Gratitude Vibe Shield */}
        {activeTab === 'gratitude' && (
          <div className="space-y-3 flex-1 flex flex-col justify-between animate-in fade-in duration-200">
            <div>
              <h5 className="text-[11px] font-bold text-white flex items-center gap-1.5">
                💭 Gratitude Vibe Shield
              </h5>
              <p className="text-[9px] text-neutral-400 leading-normal">
                Click floating positive cognitive thoughts to construct your radiant defensive mind barrier.
              </p>
            </div>

            {/* Canvas with floating words */}
            <div className="bg-neutral-950/50 border border-neutral-850 rounded-2xl h-36 relative overflow-hidden">
              {gratitudeWords.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => collectWord(item.word)}
                  style={{ left: item.x, top: item.y }}
                  className={`absolute px-2 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[9px] font-bold cursor-pointer transition-all active:scale-90 hover:scale-105 select-none ${item.color}`}
                >
                  ✨ {item.word}
                </button>
              ))}

              {gratitudeWords.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-[10px] text-neutral-500 animate-pulse">
                  Word particles recharging...
                </div>
              )}
            </div>

            {/* Aura level gauge */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[9px]">
                <span className="text-neutral-400">Vibe Shield Aura:</span>
                <span className="text-violet-400 font-bold">{auraLevel}%</span>
              </div>
              <div className="w-full bg-neutral-950 rounded-full h-1.5 overflow-hidden border border-neutral-850">
                <div 
                  className="bg-gradient-to-r from-violet-500 via-pink-500 to-emerald-500 h-1.5 transition-all duration-300"
                  style={{ width: `${auraLevel}%` }}
                />
              </div>

              {auraComplete && (
                <div className="flex justify-between items-center pt-1.5">
                  <span className="text-[9px] font-black text-emerald-400 uppercase tracking-wide">
                    👑 SHIELD STABILIZED (+150 XP)
                  </span>
                  <button
                    onClick={resetGratitude}
                    className="text-[8px] text-neutral-500 hover:text-white underline"
                  >
                    Recharge Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 5: Vagal Physiology Info */}
        {activeTab === 'vagal' && (
          <div className="space-y-3 flex-1 flex flex-col justify-between animate-in fade-in duration-200">
            <div>
              <h5 className="text-[11px] font-bold text-white flex items-center gap-1.5">
                🌸 Vagal Nerve Physiology
              </h5>
              <p className="text-[10px] text-neutral-400 leading-relaxed">
                Regular daily practice resets cortisol, raises baseline focus scores, and improves executive vocal control during high-pressure panels.
              </p>
            </div>

            <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-2xl space-y-2">
              <span className="text-[8px] font-extrabold text-amber-400 uppercase tracking-wider block">
                🧠 Cardiovascular Harmony
              </span>
              <p className="text-[9px] text-neutral-300 leading-normal">
                Practicing slow 4-sec inhalation and 6-sec exhalation boosts natural HRV (Heart Rate Variability) ranges, lowering cardiovascular adrenaline load within 60 seconds.
              </p>
            </div>

            <div className="text-[8px] text-neutral-500 italic text-center leading-normal">
              Part of the Faithly Games suite designed to harmonize mind & mechanical focus.
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// 20 Premium Procedural Synthesizer Compositions for Shuffling / Playback
interface AmbientTrack {
  id: string;
  name: string;
  emoji: string;
  notes: number[];
  tempo: number; // millisecond intervals
  waveType: 'sine' | 'square' | 'triangle';
  description: string;
  decay: number; // in seconds
  gain: number; // multiplier
}

const AMBIENT_TRACKS: AmbientTrack[] = [
  {
    id: 'zen-gardens',
    name: 'Zen Gardens',
    emoji: '🌸',
    notes: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25], // C Major Pentatonic
    tempo: 1800,
    waveType: 'sine',
    decay: 2.5,
    gain: 0.03,
    description: 'Ultra-low resonance and pure sine waves for spatial mindfulness.'
  },
  {
    id: 'cyber-alley',
    name: 'Cyberpunk Alley',
    emoji: '🌆',
    notes: [110.00, 130.81, 146.83, 164.81, 196.00, 220.00], // A Minor Low Pentatonic
    tempo: 1200,
    waveType: 'triangle',
    decay: 1.5,
    gain: 0.02,
    description: 'Steady digital pulse with warm undercurrents for active flow state.'
  },
  {
    id: 'deep-space',
    name: 'Deep Space Orbit',
    emoji: '🛰️',
    notes: [349.23, 392.00, 440.00, 523.25, 587.33, 698.46], // F Major Pentatonic
    tempo: 2200,
    waveType: 'sine',
    decay: 3.5,
    gain: 0.02,
    description: 'Ethereal cosmic waves sliding into empty spaces. Extremely relaxing.'
  },
  {
    id: 'mountain-rise',
    name: 'Mountain Sunrise',
    emoji: '🏔️',
    notes: [293.66, 329.63, 392.00, 440.00, 587.33, 659.25], // G Major High Pentatonic
    tempo: 1600,
    waveType: 'sine',
    decay: 2.2,
    gain: 0.03,
    description: 'Crisp morning chimes that inspire long focus sprints.'
  },
  {
    id: 'rainforest',
    name: 'Rainforest Canopy',
    emoji: '🌧️',
    notes: [392.00, 440.00, 493.88, 587.33, 659.25, 783.99], // G Major Pentatonic
    tempo: 1000,
    waveType: 'sine',
    decay: 1.0,
    gain: 0.025,
    description: 'Rapid organic drops of high frequency chimes mimicking mountain rain.'
  },
  {
    id: 'neon-pulse',
    name: 'Neon Horizon',
    emoji: '✨',
    notes: [164.81, 196.00, 220.00, 246.94, 293.66, 329.63], // E Minor Pentatonic
    tempo: 1400,
    waveType: 'triangle',
    decay: 1.8,
    gain: 0.025,
    description: 'Brisk glowing focus notes designed to silence wandering thoughts.'
  },
  {
    id: 'ocean-abyss',
    name: 'Ocean Abyss',
    emoji: '🌊',
    notes: [123.47, 146.83, 164.81, 196.00, 220.00, 246.94], // B Minor Pentatonic
    tempo: 2500,
    waveType: 'sine',
    decay: 4.0,
    gain: 0.03,
    description: 'Deep subterranean swells simulating infinite underwater tides.'
  },
  {
    id: 'crystal-caves',
    name: 'Crystal Chimes',
    emoji: '💎',
    notes: [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50], // High Pentatonic
    tempo: 1300,
    waveType: 'sine',
    decay: 1.2,
    gain: 0.015,
    description: 'Sparkling celestial bells reflecting off obsidian cave walls.'
  },
  {
    id: 'aura-balance',
    name: 'Aura Alignment',
    emoji: '🧘',
    notes: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00], // A Minor Neutral Pentatonic
    tempo: 1900,
    waveType: 'sine',
    decay: 2.8,
    gain: 0.03,
    description: 'Balanced harmonic intervals that ground your sensory field.'
  },
  {
    id: 'prana-rise',
    name: 'Prana Fire Sparks',
    emoji: '🔥',
    notes: [329.63, 392.00, 493.88, 523.25, 587.33, 659.25], // E Minor Focus High
    tempo: 1100,
    waveType: 'triangle',
    decay: 1.4,
    gain: 0.02,
    description: 'Ascending notes designed to stimulate mental heat and quick thinking.'
  },
  {
    id: 'tuning-432',
    name: 'Chakra 432Hz Core',
    emoji: '📿',
    notes: [216.00, 243.00, 270.00, 324.00, 360.00, 432.00], // 432Hz Pythagorean Tuning
    tempo: 2100,
    waveType: 'sine',
    decay: 3.0,
    gain: 0.035,
    description: 'Perfect natural tuning frequency associated with physical healing.'
  },
  {
    id: 'cyber-monk',
    name: 'Cyber Monk Sanctuary',
    emoji: '🏮',
    notes: [138.59, 155.56, 185.00, 207.65, 246.94, 277.18], // C# Minor Pentatonic
    tempo: 1700,
    waveType: 'triangle',
    decay: 2.4,
    gain: 0.022,
    description: 'Solemn mechanical prayers in minor progression. Highly focusing.'
  },
  {
    id: 'delta-low',
    name: 'Subliminal Delta Pulse',
    emoji: '💤',
    notes: [82.41, 98.00, 110.00, 123.47, 146.83, 164.81], // Super Low Focus
    tempo: 2800,
    waveType: 'sine',
    decay: 5.0,
    gain: 0.04,
    description: 'Deep brainwave sync notes that lower somatic agitation.'
  },
  {
    id: 'solar-flare',
    name: 'Solar Flare Warmth',
    emoji: '☀️',
    notes: [440.00, 493.88, 554.37, 659.25, 739.99, 880.00], // A Major High Brightness
    tempo: 1250,
    waveType: 'sine',
    decay: 1.6,
    gain: 0.02,
    description: 'Optimistic high-pitched notes to elevate morning workspace morale.'
  },
  {
    id: 'theta-waves',
    name: 'Theta Flow Bridges',
    emoji: '🧬',
    notes: [146.83, 164.81, 196.00, 220.00, 261.63, 293.66], // Re-balanced
    tempo: 2000,
    waveType: 'sine',
    decay: 3.2,
    gain: 0.03,
    description: 'Alternating mental frequency loops that calm a busy creative brain.'
  },
  {
    id: 'night-coffee',
    name: 'Midnight Brew Ambient',
    emoji: '☕',
    notes: [196.00, 220.00, 233.08, 261.63, 293.66, 349.23], // G Minor Blues Pentatonic
    tempo: 1500,
    waveType: 'sine',
    decay: 2.0,
    gain: 0.03,
    description: 'Late night lo-fi synthesizer vibrations for solitary programmers.'
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour Sunset',
    emoji: '🌇',
    notes: [293.66, 311.13, 349.23, 392.00, 440.00, 587.33], // D Minor Sunset
    tempo: 1800,
    waveType: 'sine',
    decay: 2.6,
    gain: 0.025,
    description: 'Warm, slightly melancholic tones that ease sunset anxiety.'
  },
  {
    id: 'infinite-loop',
    name: 'Infinite Loop',
    emoji: '♾️',
    notes: [185.00, 207.65, 220.00, 277.18, 311.13, 369.99], // F# Minor Loop
    tempo: 1350,
    waveType: 'triangle',
    decay: 1.9,
    gain: 0.02,
    description: 'Hypnotic repetitive sequences optimized for coding focus.'
  },
  {
    id: 'stardust-glow',
    name: 'Stardust Sparkles',
    emoji: '🌌',
    notes: [554.37, 622.25, 698.46, 830.61, 932.33, 1108.73], // Db Major High Space
    tempo: 1450,
    waveType: 'sine',
    decay: 1.5,
    gain: 0.015,
    description: 'Extremely light celestial frequencies mirroring twinkling constellations.'
  },
  {
    id: 'cosmic-nirvana',
    name: 'Cosmic Nirvana Space',
    emoji: '🪐',
    notes: [246.94, 277.18, 311.13, 369.99, 415.30, 493.88], // B Major Grand Ambient
    tempo: 2300,
    waveType: 'sine',
    decay: 3.8,
    gain: 0.03,
    description: 'Ultimate tranquilizing soundscape mimicking absolute silence.'
  }
];

// Global leaderboard entries
const LEADERBOARD_ENTRIES = [
  { rank: 1, name: 'Alex Rivera', xp: 3450, badge: '👑 Grandmaster' },
  { rank: 2, name: 'Taylor Swift', xp: 2900, badge: '🔥 Career Guru' },
  { rank: 3, name: 'Elena Rostova', xp: 2540, badge: '📄 Resume Master' },
  { rank: 4, name: 'You (Beshoy)', xp: 1250, badge: '⚡ Quiz Wizard' },
  { rank: 5, name: 'Marcus Vance', xp: 1120, badge: '🎨 Design Champ' },
  { rank: 6, name: 'Hiroshi Tanaka', xp: 950, badge: '🧠 Systems Pro' }
];

export default function FaithlyGames() {
  const { user, addXp, triggerConfetti } = useApp();
  
  // Custom View Tabs for the Arena
  const [viewTab, setViewTab] = useState<'arena' | 'roadmaps' | 'zen'>('arena');
  const [activeTechnique, setActiveTechnique] = useState<BreathingTechnique>(PRESETS[0]);

  // Selected study department / track
  const [activeDept, setActiveDept] = useState<string>('Product Design');
  const [selectedLevelIdx, setSelectedLevelIdx] = useState<number>(0);
  const [gameMode, setGameMode] = useState<'lesson' | 'flashcards' | 'quiz' | 'challenge' | 'complete'>('lesson');

  // Interactive study state controllers
  const [currentFlashIdx, setCurrentFlashIdx] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [selectedAnsIdx, setSelectedAnsIdx] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Sound Engine
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [selectedTrackIdx, setSelectedTrackIdx] = useState<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscIntervalRef = useRef<any>(null);

  // Synthesize custom sound live via Web Audio API (No files or network dependencies!)
  const playSynthSound = (frequency: number, type: 'sine' | 'square' | 'triangle' = 'sine', duration = 0.15) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio Context failed to trigger sound', e);
    }
  };

  // Generate dynamic procedural levels endlessly so it never gets repetitive!
  const activeLevel: GameLevel = activeDept === 'Zen Breathing' 
    ? {
        id: 999,
        name: 'Zen Breathing Focus',
        difficulty: 'Beginner',
        lesson: {
          title: 'The Power of Resonant Breathing',
          content: 'Deep breathing resets your autonomic nervous system, lowers cortisol, and improves heart rate variability (HRV).'
        },
        flashcards: [
          { front: 'Box Breathing', back: '4s inhale, 4s hold, 4s exhale, 4s hold' }
        ],
        quiz: [
          {
            question: 'What count does Navy SEAL tactical box breathing use?',
            options: ['2 seconds', '4 seconds', '8 seconds', '10 seconds'],
            correctIdx: 1,
            explanation: 'Box breathing uses an equal 4-second count for all phases.'
          }
        ],
        challenge: {
          situation: 'You have a high-stakes final loop interview in 5 minutes and your heart is pounding.',
          choices: [
            { text: 'Perform 4 cycles of Box Breathing to calm adrenal spikes', xp: 50, feedback: 'Perfect choice to trigger parasympathetic activation!' }
          ]
        }
      } 
    : generateProceduralLevel(activeDept, selectedLevelIdx + 1);

  // Procedural background music generator (Ambient synthesizer - supporting 20 premium tracks)
  const startMusicTrack = (trackIdx: number) => {
    try {
      if (oscIntervalRef.current) clearInterval(oscIntervalRef.current);
      
      let ctx = audioCtxRef.current;
      if (!ctx || ctx.state === 'closed') {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        ctx = new AudioCtx();
        audioCtxRef.current = ctx;
      }

      const currentTrack = AMBIENT_TRACKS[trackIdx];
      const { notes, tempo, waveType, decay, gain: volumeVal } = currentTrack;

      // Play an initial sweet chime to announce track start
      playSynthSound(notes[2], waveType, 0.4);

      oscIntervalRef.current = setInterval(() => {
        if (!ctx || ctx.state === 'closed') return;
        const randNote = notes[Math.floor(Math.random() * notes.length)];
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = waveType;
        osc.frequency.setValueAtTime(randNote, ctx.currentTime);
        
        gainNode.gain.setValueAtTime(volumeVal, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + decay);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + decay);
      }, tempo);

      setMusicPlaying(true);
      setSelectedTrackIdx(trackIdx);
    } catch (e) {
      console.error(e);
    }
  };

  const stopMusic = () => {
    if (oscIntervalRef.current) clearInterval(oscIntervalRef.current);
    if (audioCtxRef.current) {
      try {
        if (audioCtxRef.current.state !== 'closed') {
          audioCtxRef.current.close();
        }
      } catch (e) {}
    }
    setMusicPlaying(false);
  };

  const toggleMusic = () => {
    if (musicPlaying) {
      stopMusic();
    } else {
      startMusicTrack(selectedTrackIdx);
    }
  };

  // Cleanup music context on unmount
  useEffect(() => {
    return () => {
      if (oscIntervalRef.current) clearInterval(oscIntervalRef.current);
      if (audioCtxRef.current) {
        try {
          if (audioCtxRef.current.state !== 'closed') {
            audioCtxRef.current.close();
          }
        } catch (e) {}
      }
    };
  }, []);

  const resetMode = (mode: typeof gameMode) => {
    setCurrentFlashIdx(0);
    setIsFlipped(false);
    setCurrentQuizIdx(0);
    setSelectedAnsIdx(null);
    setQuizScore(0);
    setQuizFinished(false);
    setGameMode(mode);
  };

  const handleCorrectAnswer = () => {
    playSynthSound(587.33, 'triangle', 0.2); // D5
    setTimeout(() => playSynthSound(880, 'sine', 0.25), 100); // A5 (Happy chord)
  };

  const handleWrongAnswer = () => {
    playSynthSound(220, 'square', 0.3); // A3 (Dull buzz)
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 text-left">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-neutral-900 pb-5">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Interactive Study Arena</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display flex items-center gap-2">
            Faithly Games <Sparkles className="w-6 h-6 text-violet-400 animate-pulse" />
          </h1>
          <p className="text-neutral-500 text-xs">An endless, dynamic micro-learning gamification arena. Study cards, answer quizzes, solve situational case challenges, and earn weekly XP!</p>
        </div>
        
        {/* Ambient Synthesizer Background Music */}
        <button 
          onClick={toggleMusic}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
            musicPlaying 
              ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-violet-400' 
              : 'bg-neutral-900 border-neutral-850 text-neutral-400 hover:text-white'
          }`}
        >
          {musicPlaying ? <Volume2 className="w-4 h-4 text-violet-400 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
          {musicPlaying ? 'Ambient Synthesizer Active' : 'Play Focus Synth Music'}
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-950/40 border border-violet-900/30 flex items-center justify-center text-xl">
            🔥
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Daily Streak</p>
            <p className="text-sm font-bold text-white">7 Days Active</p>
          </div>
        </div>
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-950/40 border border-yellow-900/30 flex items-center justify-center text-xl">
            🏆
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Global Rank</p>
            <p className="text-sm font-bold text-white">#4 Weekly</p>
          </div>
        </div>
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-950/40 border border-green-900/30 flex items-center justify-center text-xl">
            ⚡
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Level Progress</p>
            <p className="text-sm font-bold text-white">{user?.xp || 1250} Total XP</p>
          </div>
        </div>
        <div className="p-4 bg-neutral-900/60 border border-neutral-900 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-950/40 border border-blue-900/30 flex items-center justify-center text-xl">
            🛡️
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">Unlocked Badges</p>
            <p className="text-sm font-bold text-white">Quiz Wizard, Pro</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-neutral-900/40 p-1 rounded-2xl border border-neutral-900 max-w-xl">
        <button
          onClick={() => {
            playSynthSound(440, 'sine', 0.1);
            setViewTab('arena');
          }}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            viewTab === 'arena'
              ? 'bg-blue-600 text-white shadow shadow-blue-950'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-950/20'
          }`}
        >
          <span>🎯</span> Study Arena
        </button>
        <button
          onClick={() => {
            playSynthSound(554.37, 'sine', 0.1);
            setViewTab('roadmaps');
          }}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            viewTab === 'roadmaps'
              ? 'bg-[#8B5CF6] text-white shadow shadow-violet-950'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-950/20'
          }`}
        >
          <span>🗺️</span> Skill Pathways
        </button>
        <button
          onClick={() => {
            playSynthSound(659.25, 'sine', 0.1);
            setViewTab('zen');
          }}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            viewTab === 'zen'
              ? 'bg-emerald-600 text-white shadow shadow-emerald-950'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-950/20'
          }`}
        >
          <span>🧘</span> Zen & Synths
        </button>
      </div>

      {viewTab === 'arena' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: 20 Study Paths + Zen Breathing */}
        <div className="lg:col-span-3 space-y-3 relative z-10">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider pl-1">Study Pathways (20 Games)</h3>
          <div className="space-y-1 bg-neutral-900/40 border border-neutral-900 p-2.5 rounded-2xl max-h-[440px] overflow-y-auto custom-scrollbar">
            
            {/* 20 Dynamic Pathways */}
            {Object.keys(GENERATED_TRACKS).map((name) => {
              const active = name === activeDept;
              return (
                <button
                  key={name}
                  onClick={() => {
                    playSynthSound(330, 'sine', 0.08);
                    setActiveDept(name);
                    setSelectedLevelIdx(0);
                    resetMode('lesson');
                  }}
                  className={`group w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    active 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500 text-white shadow-lg shadow-blue-950/50 scale-[1.01]' 
                      : 'bg-transparent border-transparent text-neutral-400 hover:text-white hover:bg-neutral-950/50 hover:border-neutral-850'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-base shrink-0">{GENERATED_TRACKS[name].icon}</span>
                    <span className="truncate">{name}</span>
                  </div>
                  <span className={`text-[8px] font-bold tracking-widest uppercase font-mono px-1.5 py-0.5 rounded transition-all shrink-0 ${
                    active ? 'bg-white/20 text-white' : 'text-neutral-500 group-hover:text-neutral-400 bg-neutral-950/40'
                  }`}>
                    GAME
                  </span>
                </button>
              );
            })}

            {/* Special Zen Breathing Pathway */}
            <div className="border-t border-neutral-900 pt-1.5 mt-1.5">
              <button
                onClick={() => {
                  playSynthSound(440, 'sine', 0.1);
                  setActiveDept('Zen Breathing');
                  resetMode('lesson');
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  activeDept === 'Zen Breathing'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-500 text-white shadow-lg shadow-emerald-950/50 scale-[1.01]'
                    : 'bg-transparent border-transparent text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/20 hover:border-emerald-950'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className="text-base shrink-0">🧘</span>
                  <span className="truncate">Zen Breathe Focus</span>
                </div>
                <span className={`text-[8px] font-black tracking-widest uppercase font-mono px-1.5 py-0.5 rounded transition-all shrink-0 ${
                  activeDept === 'Zen Breathing' ? 'bg-white/20 text-white' : 'text-emerald-500/80 bg-emerald-950/10'
                }`}>
                  CORE
                </span>
              </button>
            </div>

          </div>
        </div>

        {/* Center column: Gameplay Dashboard */}
        <div className="lg:col-span-6 space-y-6 relative">
          
          {activeDept === 'Zen Breathing' ? (
            <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 min-h-[460px] flex flex-col relative overflow-hidden">
              <BackgroundDice />
              <BreathingGame 
                addXp={addXp} 
                triggerConfetti={triggerConfetti} 
                playSynthSound={playSynthSound} 
                activeTechnique={activeTechnique}
                setActiveTechnique={setActiveTechnique}
              />
            </div>
          ) : (
            <>
              {/* Path Header info */}
              <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-900 space-y-2">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <span className="text-[10px] font-bold text-[#8B5CF6] uppercase tracking-wider">{activeDept} Track</span>
                  
                  {/* Endless Level Stepper Selector */}
                  <div className="flex items-center gap-1.5 bg-neutral-950 px-2 py-1 border border-neutral-850 rounded-lg">
                    <button
                      disabled={selectedLevelIdx === 0}
                      onClick={() => {
                        playSynthSound(293.66, 'sine', 0.1);
                        setSelectedLevelIdx(prev => Math.max(0, prev - 1));
                        resetMode('lesson');
                      }}
                      className="text-neutral-500 hover:text-white disabled:opacity-30 px-1 text-xs font-bold"
                    >
                      &larr;
                    </button>
                    <span className="text-[10px] font-bold text-white font-mono">LEVEL {selectedLevelIdx + 1}</span>
                    <button
                      onClick={() => {
                        playSynthSound(329.63, 'sine', 0.1);
                        setSelectedLevelIdx(prev => prev + 1);
                        resetMode('lesson');
                      }}
                      className="text-neutral-500 hover:text-white px-1 text-xs font-bold"
                    >
                      &rarr;
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-1">
                  <h2 className="text-lg font-extrabold text-white">{activeLevel.name}</h2>
                  <span className="text-[10px] font-bold bg-yellow-950/40 border border-yellow-900/30 text-yellow-500 px-2 py-0.5 rounded-md">
                    {activeLevel.difficulty}
                  </span>
                </div>
                
                <p className="text-[11px] text-neutral-400">{GENERATED_TRACKS[activeDept]?.tagline}</p>

                {/* Level Phase Steps (1 to 4) */}
                <div className="flex items-center justify-between pt-4 pb-2 border-t border-neutral-950 mt-4">
                  {['lesson', 'flashcards', 'quiz', 'challenge'].map((m, idx) => {
                    const labels = ['Read Lesson', 'Study Cards', 'Pass Quiz', 'Solve Case'];
                    const active = gameMode === m || (gameMode === 'complete' && m === 'challenge');
                    
                    return (
                      <div 
                        key={m}
                        onClick={() => {
                          playSynthSound(349.23 + (idx * 50), 'sine', 0.08);
                          resetMode(m as any);
                        }}
                        className="flex flex-col items-center cursor-pointer group flex-1"
                      >
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs transition-all ${
                          active 
                            ? 'bg-blue-600 border-blue-500 text-white scale-110 shadow shadow-blue-950' 
                            : 'bg-neutral-950 border-neutral-850 text-neutral-500 group-hover:text-neutral-300'
                        }`}>
                          {idx + 1}
                        </div>
                        <span className={`text-[9px] font-bold mt-1.5 transition-colors ${active ? 'text-white' : 'text-neutral-500'}`}>
                          {labels[idx]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Core Game View Card */}
              <div className="p-6 rounded-3xl bg-neutral-900/60 border border-neutral-900 min-h-[380px] flex flex-col justify-between relative overflow-hidden">
                <BackgroundDice />
                
                <AnimatePresence mode="wait">
                  {gameMode === 'lesson' && (
                    <motion.div
                      key="lesson"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4 flex-1 flex flex-col justify-between relative z-10"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[#8B5CF6]">
                          <BookOpen className="w-4 h-4" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Lesson Material</span>
                        </div>
                        <h3 className="text-base font-bold text-white">{activeLevel.lesson.title}</h3>
                        <p className="text-xs text-neutral-300 leading-relaxed font-medium bg-neutral-950/60 border border-neutral-950 p-4 rounded-xl">
                          {activeLevel.lesson.content}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          playSynthSound(523.25, 'sine', 0.1);
                          setGameMode('flashcards');
                        }}
                        className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-3 rounded-xl w-full flex items-center justify-center gap-1.5 mt-6 cursor-pointer"
                      >
                        I'm Ready, Study Flashcards <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}

                  {gameMode === 'flashcards' && (
                    <motion.div
                      key="flashcards"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4 flex-1 flex flex-col justify-between relative z-10"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-[#8B5CF6]">
                          <span className="text-[10px] font-bold uppercase tracking-wider">Flashcards Training</span>
                          <span className="text-[10px] text-neutral-500">Card {currentFlashIdx + 1} of {activeLevel.flashcards.length}</span>
                        </div>
                        
                        {/* Flippable card */}
                        <div 
                          onClick={() => {
                            playSynthSound(440, 'sine', 0.08); // A4
                            setIsFlipped(!isFlipped);
                          }}
                          className="h-44 bg-neutral-950 rounded-2xl border border-neutral-850 flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-neutral-700 transition-all relative select-none"
                        >
                          <p className="text-xs text-neutral-400 uppercase tracking-widest font-semibold absolute top-4">
                            {isFlipped ? 'Answer' : 'Question'}
                          </p>
                          
                          <p className="text-sm font-bold text-white max-w-md">
                            {isFlipped 
                              ? activeLevel.flashcards[currentFlashIdx].back 
                              : activeLevel.flashcards[currentFlashIdx].front}
                          </p>

                          <p className="text-[9px] text-neutral-600 font-semibold absolute bottom-4 uppercase tracking-widest">
                            Tap to flip
                          </p>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="flex gap-3">
                        {currentFlashIdx > 0 ? (
                          <button
                            onClick={() => {
                              setCurrentFlashIdx(prev => prev - 1);
                              setIsFlipped(false);
                            }}
                            className="flex-1 py-2.5 rounded-xl border border-neutral-800 hover:bg-neutral-950 text-neutral-400 text-xs font-bold cursor-pointer"
                          >
                            Prev Card
                          </button>
                        ) : null}

                        {currentFlashIdx < activeLevel.flashcards.length - 1 ? (
                          <button
                            onClick={() => {
                              setCurrentFlashIdx(prev => prev + 1);
                              setIsFlipped(false);
                            }}
                            className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                          >
                            Next Card
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              playSynthSound(659.25, 'triangle', 0.15); // E5
                              setGameMode('quiz');
                            }}
                            className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold cursor-pointer"
                          >
                            Unlock Division Quiz <ChevronRight className="w-4 h-4 ml-1 inline" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {gameMode === 'quiz' && (
                    <motion.div
                      key="quiz"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4 flex-1 flex flex-col justify-between relative z-10"
                    >
                      {!quizFinished ? (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center text-[#8B5CF6]">
                            <span className="text-[10px] font-bold uppercase tracking-wider">Concept Quiz Challenge</span>
                            <span className="text-[10px] text-neutral-500">Question {currentQuizIdx + 1} of {activeLevel.quiz.length}</span>
                          </div>

                          <h3 className="text-xs font-bold text-white leading-relaxed">
                            {activeLevel.quiz[currentQuizIdx].question}
                          </h3>

                          <div className="space-y-2">
                            {activeLevel.quiz[currentQuizIdx].options.map((opt, idx) => {
                              const isSelected = selectedAnsIdx === idx;
                              return (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    if (selectedAnsIdx !== null) return; // Prevent double select
                                    setSelectedAnsIdx(idx);
                                    const isCorrect = idx === activeLevel.quiz[currentQuizIdx].correctIdx;
                                    if (isCorrect) {
                                      setQuizScore(prev => prev + 1);
                                      handleCorrectAnswer();
                                    } else {
                                      handleWrongAnswer();
                                    }
                                  }}
                                  className={`w-full text-left p-3.5 rounded-xl text-xs font-medium border transition-all flex justify-between items-center cursor-pointer ${
                                    selectedAnsIdx !== null
                                      ? idx === activeLevel.quiz[currentQuizIdx].correctIdx
                                        ? 'bg-green-950/20 border-green-500 text-green-400'
                                        : isSelected
                                          ? 'bg-red-950/20 border-red-500 text-red-400'
                                          : 'bg-neutral-950 border-neutral-900 text-neutral-500'
                                      : 'bg-neutral-950 border-neutral-850 text-neutral-300 hover:border-neutral-700'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {selectedAnsIdx !== null && idx === activeLevel.quiz[currentQuizIdx].correctIdx && (
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {/* Explanation Block */}
                          {selectedAnsIdx !== null && (
                            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-900 text-[10px] text-neutral-400 leading-relaxed">
                              <span className="font-bold text-neutral-300 uppercase block mb-0.5">Explanation</span>
                              {activeLevel.quiz[currentQuizIdx].explanation}
                            </div>
                          )}

                          {selectedAnsIdx !== null && (
                            <button
                              onClick={() => {
                                if (currentQuizIdx < activeLevel.quiz.length - 1) {
                                  setCurrentQuizIdx(prev => prev + 1);
                                  setSelectedAnsIdx(null);
                                } else {
                                  setQuizFinished(true);
                                }
                              }}
                              className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              {currentQuizIdx < activeLevel.quiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-4 text-center py-6 flex-1 flex flex-col justify-between">
                          <div className="space-y-3">
                            <Award className="w-12 h-12 text-yellow-500 mx-auto" />
                            <h3 className="text-base font-bold text-white">Quiz Finished!</h3>
                            <p className="text-xs text-neutral-300">
                              You scored <span className="text-green-400 font-extrabold">{quizScore} / {activeLevel.quiz.length}</span> correct answers.
                            </p>
                          </div>

                          <button
                            onClick={() => {
                              playSynthSound(783.99, 'sine', 0.2); // G5
                              setGameMode('challenge');
                            }}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            Enter Situational Case Challenge <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {gameMode === 'challenge' && (
                    <motion.div
                      key="challenge"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4 flex-1 flex flex-col justify-between relative z-10"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[#8B5CF6]">
                          <QuestionIcon className="w-4 h-4" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Situational Case Dilemma</span>
                        </div>

                        <p className="text-xs text-neutral-300 leading-relaxed font-semibold bg-neutral-950/60 p-4 border border-neutral-950 rounded-xl">
                          {activeLevel.challenge.situation}
                        </p>

                        <div className="space-y-2 pt-2">
                          {activeLevel.challenge.choices.map((c, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                addXp(c.xp, `Resolved ${activeDept} scenario challenge`);
                                if (c.xp >= 30) {
                                  triggerConfetti('normal');
                                  playSynthSound(880, 'sine', 0.3); // High win chime
                                } else {
                                  playSynthSound(330, 'square', 0.25); // Low buzz
                                }
                                setGameMode('complete');
                              }}
                              className="w-full text-left p-3 rounded-xl border border-neutral-850 hover:border-neutral-700 text-neutral-300 text-xs font-medium hover:bg-neutral-950/40 transition-all flex items-center justify-between cursor-pointer"
                            >
                              <span>{c.text}</span>
                              <ArrowRight className="w-4 h-4 text-neutral-600 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {gameMode === 'complete' && (
                    <motion.div
                      key="complete"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center py-8 space-y-6 flex-1 flex flex-col justify-between relative z-10"
                    >
                      <div className="space-y-4">
                        <div className="w-16 h-16 rounded-full bg-green-950/40 border border-green-900/40 flex items-center justify-center text-3xl mx-auto">
                          🎉
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-base font-bold text-white">Path Completed successfully!</h3>
                          <p className="text-xs text-neutral-400">
                            Awesome job! You have acquired +50 XP and a division completion star in {activeDept}.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => resetMode('lesson')}
                          className="flex-1 py-3 bg-neutral-950 border border-neutral-850 rounded-xl hover:bg-neutral-900 text-neutral-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" /> Replay Path
                        </button>
                        <button
                          onClick={() => {
                            playSynthSound(440, 'sine', 0.15);
                            setSelectedLevelIdx(prev => prev + 1);
                            resetMode('lesson');
                          }}
                          className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          Next Level Node <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

        </div>

        {/* Right Column: Daily Challenges & Weekly Leaderboards */}
        <div className="lg:col-span-3 space-y-6 relative z-10">
          
          {/* Daily Challenge Card */}
          <div className="p-5 bg-neutral-900/40 border border-neutral-900 rounded-3xl space-y-3">
            <div className="flex items-center gap-1.5 text-yellow-500">
              <Zap className="w-4 h-4 fill-current" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Daily Challenge</span>
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-white">The Perfect Pitch Combo</h4>
              <p className="text-[10px] text-neutral-400 leading-relaxed">
                Complete a cold Linkedin outreach message simulation and pass with a 5-star score before the daily timer rolls over.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[9px] text-neutral-500">
              <Clock className="w-3.5 h-3.5" />
              <span>Ends in 7h 14m</span>
            </div>
          </div>

          {/* Weekly Competitions Leaderboard */}
          <div className="p-5 bg-neutral-900/40 border border-neutral-900 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-[#8B5CF6]">
              <Trophy className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Weekly Competition</span>
            </div>

            <div className="space-y-2.5">
              {LEADERBOARD_ENTRIES.map((entry) => {
                const isUser = entry.name.includes('You');
                return (
                  <div 
                    key={entry.rank}
                    className={`flex items-center justify-between p-2 rounded-xl border text-xs ${
                      isUser 
                        ? 'bg-blue-950/20 border-blue-900/40 text-blue-400' 
                        : 'bg-neutral-950/40 border-neutral-950 text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-4 h-4 font-bold text-[10px] flex items-center justify-center rounded ${
                        entry.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                        entry.rank === 2 ? 'bg-neutral-300/20 text-neutral-300' :
                        entry.rank === 3 ? 'bg-amber-600/20 text-amber-500' : 'text-neutral-500'
                      }`}>
                        {entry.rank}
                      </span>
                      <div className="truncate min-w-0">
                        <p className="font-bold text-white truncate text-[11px] leading-tight">{entry.name}</p>
                        <span className="text-[8px] text-neutral-500 font-semibold">{entry.badge}</span>
                      </div>
                    </div>
                    <span className="font-extrabold text-[10px] shrink-0">{entry.xp} XP</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
      )}

      {/* Interactive Skill Roadmaps Section */}
      {viewTab === 'roadmaps' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Study Pathways Track Selection */}
          <div className="lg:col-span-3 space-y-3 relative z-10 animate-in fade-in duration-350">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider pl-1">Pathway Selection (20 Games)</h3>
            <div className="space-y-1 bg-neutral-900/40 border border-neutral-900 p-2.5 rounded-2xl max-h-[440px] overflow-y-auto custom-scrollbar">
              {Object.keys(GENERATED_TRACKS).map((name) => {
                const active = name === activeDept;
                return (
                  <button
                    key={name}
                    onClick={() => {
                      playSynthSound(330, 'sine', 0.08);
                      setActiveDept(name);
                    }}
                    className={`group w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      active 
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-indigo-600 border-[#8B5CF6] text-white shadow-lg shadow-violet-950/50 scale-[1.01]' 
                        : 'bg-transparent border-transparent text-neutral-400 hover:text-white hover:bg-neutral-950/50 hover:border-neutral-850'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="text-base shrink-0">{GENERATED_TRACKS[name].icon}</span>
                      <span className="truncate">{name}</span>
                    </div>
                    <span className={`text-[8px] font-bold tracking-widest uppercase font-mono px-1.5 py-0.5 rounded transition-all shrink-0 ${
                      active ? 'bg-white/20 text-white' : 'text-neutral-500 group-hover:text-neutral-400 bg-neutral-950/40'
                    }`}>
                      GAME
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Full Roadmap Flowchart Details */}
          <div className="lg:col-span-6 space-y-6 animate-in fade-in duration-350">
            <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">Interactive Skill Career Roadmap</span>
                  <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <span>{GENERATED_TRACKS[activeDept]?.icon}</span> {activeDept} Pathway
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-900/30 border border-violet-500/20 text-violet-400">
                  20 Core Milestones
                </span>
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed">
                {GENERATED_TRACKS[activeDept]?.tagline} This pathway breaks down the essential skill acquisitions, key reading matrices, and operational workflows required to secure senior-level expertise.
              </p>

              {/* The Tech Tree Branching Flowchart */}
              <div className="space-y-6 relative border-l border-neutral-850 pl-5 ml-2.5">
                
                {/* Milestone 1 */}
                <div className="relative">
                  {/* Glowing connector bullet */}
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-violet-500 border border-black shadow shadow-violet-500" />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold text-violet-400 uppercase tracking-wider">Milestone 1 — Foundations</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-emerald-950/40 text-emerald-400 border border-emerald-900/20 rounded font-semibold">Unlocked</span>
                    </div>
                    <h4 className="text-sm font-bold text-white leading-snug">Core Conceptual Syntax & Heuristics</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Begin by masterfully navigating baseline rules, dictionary variables, and syntax parameters. You will learn to isolate individual operations, parse output trees, and run high-efficiency heuristics models.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="text-[9px] bg-neutral-950 border border-neutral-850 px-2 py-0.5 rounded text-neutral-400 font-mono">15 XP Task</span>
                      <span className="text-[9px] bg-neutral-950 border border-neutral-850 px-2 py-0.5 rounded text-neutral-400 font-mono">2 Lessons</span>
                    </div>
                  </div>
                </div>

                {/* Milestone 2 */}
                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-[#8B5CF6] border border-black shadow shadow-violet-500" />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold text-[#8B5CF6] uppercase tracking-wider">Milestone 2 — System Integration</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-emerald-950/40 text-emerald-400 border border-emerald-900/20 rounded font-semibold">Active</span>
                    </div>
                    <h4 className="text-sm font-bold text-white leading-snug">Component Compositions & State Integrity</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Deepen operations by integrating multi-layered state trees, handling clean context hooks, preventing re-render floods, and structuring clean data propagation pipelines.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="text-[9px] bg-neutral-950 border border-neutral-850 px-2 py-0.5 rounded text-neutral-400 font-mono">35 XP Quiz</span>
                      <span className="text-[9px] bg-neutral-950 border border-neutral-850 px-2 py-0.5 rounded text-neutral-400 font-mono">1 Flashcard Deck</span>
                    </div>
                  </div>
                </div>

                {/* Milestone 3 */}
                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-blue-500 border border-black" />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-wider">Milestone 3 — High-Friction Dilemmas</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-neutral-950 text-neutral-500 border border-neutral-850 rounded font-semibold">Level Locked</span>
                    </div>
                    <h4 className="text-sm font-bold text-white leading-snug">Distributed Stress Testing & Failure Grace</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Simulate network drops, race conditions, schema migrations, and high-concurrency constraints. Build fallback triggers and custom diagnostic telemetry overlays.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="text-[9px] bg-neutral-950 border border-neutral-850 px-2 py-0.5 rounded text-neutral-400 font-mono">50 XP Scenario</span>
                      <span className="text-[9px] bg-neutral-950 border border-neutral-850 px-2 py-0.5 rounded text-neutral-400 font-mono">Live Simulation</span>
                    </div>
                  </div>
                </div>

                {/* Milestone 4 */}
                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-neutral-800 border border-black" />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold text-neutral-500 uppercase tracking-wider">Milestone 4 — Executive Command</span>
                    </div>
                    <h4 className="text-sm font-bold text-neutral-500 leading-snug">Salary Leverage & Strategic Alignment</h4>
                    <p className="text-xs text-neutral-500 leading-relaxed">
                      Learn to anchor financial values, articulate high-impact business outcomes, leverage peer structures, and structure premium equity vesting bonuses.
                    </p>
                  </div>
                </div>

              </div>

              {/* High-Friction Call To Action to test current active milestones */}
              <div className="p-4 bg-violet-950/20 border border-violet-900/30 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white">Ready to test these milestones?</h4>
                  <p className="text-[10px] text-neutral-400">Jump directly into the interactive study arena to practice these skills.</p>
                </div>
                <button
                  onClick={() => {
                    playSynthSound(587.33, 'sine', 0.25);
                    setViewTab('arena');
                  }}
                  className="px-3.5 py-2 bg-[#8B5CF6] hover:bg-violet-500 text-white text-[10px] font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                >
                  Enter Study Arena <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

          {/* Right: Resources & Pathway Curriculums */}
          <div className="lg:col-span-3 space-y-4 animate-in fade-in duration-350">
            <div className="p-5 bg-neutral-900/40 border border-neutral-900 rounded-3xl space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                📚 Curriculum Reading
              </h4>
              <div className="space-y-3">
                <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-violet-400 uppercase">Core Whitepaper</span>
                  <h5 className="text-xs font-bold text-white">Systematics of Modern Scaling</h5>
                  <p className="text-[10px] text-neutral-400 leading-relaxed">The authoritative treatise on engineering management heuristics.</p>
                </div>
                <div className="p-3 bg-neutral-950 border border-neutral-850 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-blue-400 uppercase">Interactive Lab</span>
                  <h5 className="text-xs font-bold text-white">HRV & Cognitive Performance</h5>
                  <p className="text-[10px] text-neutral-400 leading-relaxed">Research linking resonant breath states with elite executive decisions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Zen, Synths, and Breathing Soundboard Section */}
      {viewTab === 'zen' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: 40 Breathing Exercises List */}
          <div className="lg:col-span-3 space-y-3 relative z-10 animate-in fade-in duration-350">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider pl-1">Breathing Exercises (40 Games)</h3>
            <div className="space-y-1 bg-neutral-900/40 border border-neutral-900 p-2.5 rounded-2xl max-h-[500px] overflow-y-auto custom-scrollbar">
              {PRESETS.map((tech) => {
                const active = tech.id === activeTechnique.id;
                return (
                  <button
                    key={tech.id}
                    onClick={() => {
                      playSynthSound(440, 'sine', 0.1);
                      setActiveTechnique(tech);
                      setActiveDept('Zen Breathing');
                    }}
                    className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer space-y-1 ${
                      active 
                        ? 'bg-emerald-600 text-white shadow shadow-emerald-950' 
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-950/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[11px] truncate">{tech.name}</span>
                      <span className="text-[8px] opacity-75 uppercase px-1 py-0.2 rounded bg-neutral-950/40 font-mono">{tech.category}</span>
                    </div>
                    <p className="text-[9px] text-neutral-300 line-clamp-2 leading-relaxed">{tech.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Column: Active Breathing Game Portal & Shuffler Music Control */}
          <div className="lg:col-span-6 space-y-6 animate-in fade-in duration-350">
            
            {/* The Breathing Game Area */}
            <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 min-h-[460px] flex flex-col relative overflow-hidden">
              <BackgroundDice />
              <div className="flex justify-between items-center relative z-10 border-b border-neutral-900 pb-3 mb-4">
                <div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Active Breathing Game</span>
                  <h3 className="text-sm font-bold text-white">{activeTechnique.name}</h3>
                </div>
                <span className="text-[9px] px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-900 font-mono font-bold">
                  {activeTechnique.inhale}-{activeTechnique.holdIn}-{activeTechnique.exhale}-{activeTechnique.holdOut} Rhythm
                </span>
              </div>
              <BreathingGame 
                addXp={addXp} 
                triggerConfetti={triggerConfetti} 
                playSynthSound={playSynthSound} 
                activeTechnique={activeTechnique}
                setActiveTechnique={setActiveTechnique}
              />
            </div>

            {/* Shuffler Music Studio Control */}
            <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-900 space-y-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B5CF6]/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-violet-400 font-bold uppercase tracking-widest">Focus Synth Music Board</span>
                  <h3 className="text-sm font-bold text-white">20 High-Quality Shuffling Tracks</h3>
                </div>
                <div className="flex gap-2">
                  {/* Shuffle Button */}
                  <button
                    onClick={() => {
                      const randIdx = Math.floor(Math.random() * AMBIENT_TRACKS.length);
                      playSynthSound(659.25, 'sine', 0.15);
                      startMusicTrack(randIdx);
                    }}
                    className="px-3 py-2 bg-neutral-950 border border-neutral-850 text-neutral-400 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Shuffle Track"
                  >
                    🎲 Shuffle Options
                  </button>
                  {/* Play/Stop Toggle */}
                  <button
                    onClick={toggleMusic}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                      musicPlaying 
                        ? 'bg-violet-600 border-violet-500 text-white' 
                        : 'bg-neutral-950 border-neutral-850 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {musicPlaying ? <Volume2 className="w-4 h-4 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
                    {musicPlaying ? 'Stop Synths' : 'Play Synths'}
                  </button>
                </div>
              </div>

              {/* Grid of 20 Track Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {AMBIENT_TRACKS.map((track, idx) => {
                  const active = idx === selectedTrackIdx;
                  const playingThis = active && musicPlaying;
                  return (
                    <button
                      key={track.id}
                      onClick={() => {
                        startMusicTrack(idx);
                      }}
                      className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer space-y-1 relative overflow-hidden ${
                        playingThis 
                          ? 'bg-violet-600/30 border-violet-500 text-violet-300' 
                          : active 
                          ? 'bg-neutral-900 border-neutral-850 text-neutral-300'
                          : 'bg-neutral-950/50 border-neutral-950 text-neutral-400 hover:bg-neutral-900/30 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs">{track.emoji}</span>
                        <span className="text-[10px] font-bold truncate">{track.name}</span>
                      </div>
                      <p className="text-[8px] text-neutral-500 truncate leading-normal">{track.description}</p>
                      
                      {playingThis && (
                        <span className="absolute bottom-1.5 right-1.5 flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-violet-500"></span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Zen Sandbox & Focus Games */}
          <div className="lg:col-span-3 space-y-4 animate-in fade-in duration-350">
            <ZenSandboxGames 
              addXp={addXp} 
              triggerConfetti={triggerConfetti} 
              playSynthSound={playSynthSound} 
            />
          </div>

        </div>
      )}

    </div>
  );
}
