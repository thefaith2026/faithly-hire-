import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Trophy, Heart, Zap, Volume2, VolumeX, Pause } from 'lucide-react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  brightness: number;
}

interface Enemy {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  type: 'asteroid' | 'comet' | 'ufo';
}

interface PowerUp {
  id: number;
  x: number;
  y: number;
  type: 'shield' | 'speed' | 'points';
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const SPACE_WIDTH = 800;
const SPACE_HEIGHT = 600;
const PLAYER_SIZE = 40;
const ENEMY_SPAWN_RATE = 1500;
const STAR_COUNT = 100;

export default function SpaceDodgerGame() {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'paused' | 'gameover'>('menu');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('spaceDodgerHighScore');
    return saved ? parseInt(saved) : 0;
  });
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [playerX, setPlayerX] = useState(SPACE_WIDTH / 2 - PLAYER_SIZE / 2);
  const [stars, setStars] = useState<Star[]>([]);
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [hasShield, setHasShield] = useState(false);
  const [isSpeedBoost, setIsSpeedBoost] = useState(false);
  const [muted, setMuted] = useState(false);
  
  const gameLoopRef = useRef<number>();
  const lastEnemySpawn = useRef(0);
  const lastPowerUpSpawn = useRef(0);
  const keysPressed = useRef<Set<string>>(new Set());
  const playerY = SPACE_HEIGHT - 80;

  // Initialize stars
  useEffect(() => {
    const initialStars: Star[] = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      initialStars.push({
        id: i,
        x: Math.random() * SPACE_WIDTH,
        y: Math.random() * SPACE_HEIGHT,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 2 + 0.5,
        brightness: Math.random() * 0.5 + 0.5,
      });
    }
    setStars(initialStars);
  }, []);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current.add(e.key);
      if (e.key === 'Escape' && gameState === 'playing') {
        setGameState('paused');
      } else if (e.key === 'Escape' && gameState === 'paused') {
        setGameState('playing');
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  // Create explosion particles
  const createExplosion = useCallback((x: number, y: number, color: string, count: number = 10) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = Math.random() * 3 + 2;
      newParticles.push({
        id: Date.now() + i,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
      return;
    }

    let lastTime = performance.now();

    const gameLoop = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      // Update stars
      setStars(prev => prev.map(star => ({
        ...star,
        y: (star.y + star.speed * (isSpeedBoost ? 2 : 1)) % SPACE_HEIGHT,
      })));

      // Move player
      const moveSpeed = isSpeedBoost ? 10 : 7;
      setPlayerX(prev => {
        let newX = prev;
        if (keysPressed.current.has('ArrowLeft') || keysPressed.current.has('a')) {
          newX = Math.max(0, prev - moveSpeed);
        }
        if (keysPressed.current.has('ArrowRight') || keysPressed.current.has('d')) {
          newX = Math.min(SPACE_WIDTH - PLAYER_SIZE, prev + moveSpeed);
        }
        return newX;
      });

      // Spawn enemies
      if (currentTime - lastEnemySpawn.current > ENEMY_SPAWN_RATE / level) {
        lastEnemySpawn.current = currentTime;
        const types: ('asteroid' | 'comet' | 'ufo')[] = ['asteroid', 'comet', 'ufo'];
        const type = types[Math.floor(Math.random() * types.length)];
        const newEnemy: Enemy = {
          id: currentTime,
          x: Math.random() * (SPACE_WIDTH - 50),
          y: -50,
          size: type === 'asteroid' ? 40 : type === 'comet' ? 30 : 35,
          speed: type === 'asteroid' ? 3 : type === 'comet' ? 5 : 4,
          type,
        };
        setEnemies(prev => [...prev, newEnemy]);
      }

      // Spawn power-ups
      if (currentTime - lastPowerUpSpawn.current > 10000) {
        lastPowerUpSpawn.current = currentTime;
        const types: ('shield' | 'speed' | 'points')[] = ['shield', 'speed', 'points'];
        const type = types[Math.floor(Math.random() * types.length)];
        const newPowerUp: PowerUp = {
          id: currentTime,
          x: Math.random() * (SPACE_WIDTH - 40),
          y: -40,
          type,
        };
        setPowerUps(prev => [...prev, newPowerUp]);
      }

      // Update enemies
      setEnemies(prev => {
        const updated = prev.map(enemy => ({
          ...enemy,
          y: enemy.y + enemy.speed * level,
        })).filter(enemy => enemy.y < SPACE_HEIGHT + 50);

        // Check collisions
        updated.forEach(enemy => {
          const playerRect = { x: playerX + 10, y: playerY + 10, width: PLAYER_SIZE - 20, height: PLAYER_SIZE - 20 };
          const enemyRect = { x: enemy.x + 5, y: enemy.y + 5, width: enemy.size - 10, height: enemy.size - 10 };

          if (
            playerRect.x < enemyRect.x + enemyRect.width &&
            playerRect.x + playerRect.width > enemyRect.x &&
            playerRect.y < enemyRect.y + enemyRect.height &&
            playerRect.y + playerRect.height > enemyRect.y
          ) {
            if (hasShield) {
              setHasShield(false);
              createExplosion(enemy.x + enemy.size / 2, enemy.y + enemy.size / 2, '#60A5FA', 15);
              setEnemies(e => e.filter(en => en.id !== enemy.id));
            } else {
              setLives(l => {
                const newLives = l - 1;
                if (newLives <= 0) {
                  setGameState('gameover');
                  if (score > highScore) {
                    setHighScore(score);
                    localStorage.setItem('spaceDodgerHighScore', score.toString());
                  }
                }
                return newLives;
              });
              createExplosion(enemy.x + enemy.size / 2, enemy.y + enemy.size / 2, '#EF4444', 20);
              setEnemies(e => e.filter(en => en.id !== enemy.id));
            }
          }
        });

        return updated;
      });

      // Update power-ups
      setPowerUps(prev => {
        const updated = prev.map(powerUp => ({
          ...powerUp,
          y: powerUp.y + 3,
        })).filter(powerUp => powerUp.y < SPACE_HEIGHT + 40);

        updated.forEach(powerUp => {
          const playerRect = { x: playerX, y: playerY, width: PLAYER_SIZE, height: PLAYER_SIZE };
          const powerUpRect = { x: powerUp.x, y: powerUp.y, width: 30, height: 30 };

          if (
            playerRect.x < powerUpRect.x + powerUpRect.width &&
            playerRect.x + playerRect.width > powerUpRect.x &&
            playerRect.y < powerUpRect.y + powerUpRect.height &&
            playerRect.y + playerRect.height > powerUpRect.y
          ) {
            if (powerUp.type === 'shield') {
              setHasShield(true);
            } else if (powerUp.type === 'speed') {
              setIsSpeedBoost(true);
              setTimeout(() => setIsSpeedBoost(false), 5000);
            } else if (powerUp.type === 'points') {
              setScore(s => s + 500);
            }
            createExplosion(powerUp.x + 15, powerUp.y + 15, '#FBBF24', 8);
            setPowerUps(p => p.filter(pu => pu.id !== powerUp.id));
          }
        });

        return updated;
      });

      // Update particles
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: particle.x + particle.vx,
        y: particle.y + particle.vy,
        life: particle.life - 0.02,
      })).filter(particle => particle.life > 0));

      // Increase score
      setScore(prev => prev + Math.floor(deltaTime / 100));

      // Level up
      setLevel(prev => Math.floor(score / 2000) + 1);

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, playerX, playerY, level, score, highScore, hasShield, isSpeedBoost, createExplosion]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setLives(3);
    setLevel(1);
    setPlayerX(SPACE_WIDTH / 2 - PLAYER_SIZE / 2);
    setEnemies([]);
    setPowerUps([]);
    setParticles([]);
    setHasShield(false);
    setIsSpeedBoost(false);
    lastEnemySpawn.current = performance.now();
    lastPowerUpSpawn.current = performance.now();
  };

  const getEnemyColor = (type: string) => {
    switch (type) {
      case 'asteroid': return '#8B7355';
      case 'comet': return '#FF6B6B';
      case 'ufo': return '#4ECDC4';
      default: return '#8B7355';
    }
  };

  const getPowerUpColor = (type: string) => {
    switch (type) {
      case 'shield': return '#60A5FA';
      case 'speed': return '#FBBF24';
      case 'points': return '#34D399';
      default: return '#FFFFFF';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="relative">
        {/* Game Container */}
        <div 
          className="relative overflow-hidden rounded-2xl shadow-2xl border-2 border-purple-500/30"
          style={{ width: SPACE_WIDTH, height: SPACE_HEIGHT }}
        >
          {/* Stars Background */}
          {stars.map(star => (
            <div
              key={star.id}
              className="absolute rounded-full bg-white"
              style={{
                left: star.x,
                top: star.y,
                width: star.size,
                height: star.size,
                opacity: star.brightness,
              }}
            />
          ))}

          {/* Particles */}
          {particles.map(particle => (
            <div
              key={particle.id}
              className="absolute rounded-full"
              style={{
                left: particle.x,
                top: particle.y,
                width: 6,
                height: 6,
                backgroundColor: particle.color,
                opacity: particle.life,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}

          {/* Player Ship */}
          {gameState !== 'menu' && gameState !== 'gameover' && (
            <motion.div
              className="absolute"
              style={{
                left: playerX,
                top: playerY,
                width: PLAYER_SIZE,
                height: PLAYER_SIZE,
              }}
              animate={{
                scale: isSpeedBoost ? [1, 1.1, 1] : 1,
              }}
              transition={{ duration: 0.2, repeat: isSpeedBoost ? Infinity : 0 }}
            >
              <svg viewBox="0 0 40 40" className="w-full h-full">
                {/* Shield effect */}
                {hasShield && (
                  <circle cx="20" cy="20" r="18" fill="none" stroke="#60A5FA" strokeWidth="2" opacity="0.6">
                    <animate attributeName="opacity" values="0.6;0.3;0.6" dur="1s" repeatCount="indefinite" />
                  </circle>
                )}
                {/* Ship body */}
                <path d="M20 2 L35 35 L20 28 L5 35 Z" fill="#3B82F6" />
                <path d="M20 8 L28 32 L20 26 L12 32 Z" fill="#60A5FA" />
                {/* Engine flame */}
                <motion.path
                  d="M15 35 L20 42 L25 35 Z"
                  fill="#FBBF24"
                  animate={{ scaleY: [1, 1.3, 1] }}
                  transition={{ duration: 0.1, repeat: Infinity }}
                />
              </svg>
            </motion.div>
          )}

          {/* Enemies */}
          {enemies.map(enemy => (
            <motion.div
              key={enemy.id}
              className="absolute"
              style={{
                left: enemy.x,
                top: enemy.y,
                width: enemy.size,
                height: enemy.size,
              }}
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              {enemy.type === 'asteroid' && (
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <polygon points="20,2 35,10 38,25 28,38 12,38 2,25 5,10" fill={getEnemyColor(enemy.type)} />
                  <polygon points="20,8 30,15 32,25 25,32 15,32 8,25 10,15" fill="#A08868" />
                </svg>
              )}
              {enemy.type === 'comet' && (
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <circle cx="20" cy="20" r="15" fill={getEnemyColor(enemy.type)} />
                  <circle cx="20" cy="20" r="10" fill="#FF8E8E" />
                  <ellipse cx="20" cy="10" rx="8" ry="15" fill="#FF6B6B" opacity="0.5" />
                </svg>
              )}
              {enemy.type === 'ufo' && (
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <ellipse cx="20" cy="25" rx="18" ry="8" fill={getEnemyColor(enemy.type)} />
                  <ellipse cx="20" cy="25" rx="12" ry="5" fill="#7EE8E0" />
                  <circle cx="20" cy="15" r="8" fill="#4ECDC4" />
                  <circle cx="20" cy="12" r="4" fill="#7EE8E0" />
                </svg>
              )}
            </motion.div>
          ))}

          {/* Power-ups */}
          {powerUps.map(powerUp => (
            <motion.div
              key={powerUp.id}
              className="absolute"
              style={{
                left: powerUp.x,
                top: powerUp.y,
                width: 30,
                height: 30,
              }}
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ rotate: { duration: 2, repeat: Infinity }, scale: { duration: 0.5, repeat: Infinity } }}
            >
              <svg viewBox="0 0 30 30" className="w-full h-full">
                <circle cx="15" cy="15" r="13" fill={getPowerUpColor(powerUp.type)} opacity="0.3" />
                <circle cx="15" cy="15" r="10" fill={getPowerUpColor(powerUp.type)} />
                {powerUp.type === 'shield' && <text x="15" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">🛡️</text>}
                {powerUp.type === 'speed' && <text x="15" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">⚡</text>}
                {powerUp.type === 'points' && <text x="15" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">⭐</text>}
              </svg>
            </motion.div>
          ))}

          {/* UI Overlay */}
          {gameState === 'playing' && (
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start">
              <div className="flex gap-4">
                <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <span className="text-white font-bold">{score.toLocaleString()}</span>
                </div>
                <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-400" />
                  <span className="text-white font-bold">Level {level}</span>
                </div>
              </div>
              <div className="flex gap-2">
                {[...Array(3)].map((_, i) => (
                  <Heart
                    key={i}
                    className={`w-6 h-6 ${i < lives ? 'text-red-500 fill-red-500' : 'text-gray-600'}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Menu Screen */}
          {gameState === 'menu' && (
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
                  SPACE DODGER
                </h1>
                <p className="text-gray-300 text-xl mb-8">Navigate through the asteroid field!</p>
                
                <div className="bg-white/10 rounded-xl p-6 mb-8 max-w-md">
                  <h3 className="text-lg font-semibold text-white mb-4">How to Play</h3>
                  <div className="text-gray-300 space-y-2 text-left">
                    <p>🎮 Use <kbd className="bg-white/20 px-2 py-1 rounded">←</kbd> <kbd className="bg-white/20 px-2 py-1 rounded">→</kbd> or <kbd className="bg-white/20 px-2 py-1 rounded">A</kbd> <kbd className="bg-white/20 px-2 py-1 rounded">D</kbd> to move</p>
                    <p>🛡️ Collect shields for protection</p>
                    <p>⚡ Grab speed boosts for bonus points</p>
                    <p>⭐ Avoid asteroids, comets, and UFOs!</p>
                  </div>
                </div>

                {highScore > 0 && (
                  <div className="mb-6 flex items-center gap-2 text-yellow-400">
                    <Trophy className="w-6 h-6" />
                    <span className="text-xl font-bold">High Score: {highScore.toLocaleString()}</span>
                  </div>
                )}

                <motion.button
                  onClick={startGame}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-full text-xl flex items-center gap-3 mx-auto shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-6 h-6" />
                  START GAME
                </motion.button>
              </motion.div>
            </div>
          )}

          {/* Paused Screen */}
          {gameState === 'paused' && (
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center"
              >
                <Pause className="w-20 h-20 text-white mx-auto mb-4" />
                <h2 className="text-4xl font-bold text-white mb-8">PAUSED</h2>
                <motion.button
                  onClick={() => setGameState('playing')}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-8 rounded-full text-lg flex items-center gap-2 mx-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-5 h-5" />
                  RESUME
                </motion.button>
              </motion.div>
            </div>
          )}

          {/* Game Over Screen */}
          {gameState === 'gameover' && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center"
              >
                <h2 className="text-5xl font-bold text-red-500 mb-4">GAME OVER</h2>
                
                <div className="bg-white/10 rounded-xl p-6 mb-6">
                  <div className="grid grid-cols-2 gap-6 text-white">
                    <div>
                      <p className="text-gray-400 text-sm">Final Score</p>
                      <p className="text-3xl font-bold text-yellow-400">{score.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Level Reached</p>
                      <p className="text-3xl font-bold text-purple-400">{level}</p>
                    </div>
                  </div>
                </div>

                {score >= highScore && score > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mb-6 flex items-center gap-2 text-yellow-400"
                  >
                    <Trophy className="w-8 h-8" />
                    <span className="text-2xl font-bold">NEW HIGH SCORE!</span>
                  </motion.div>
                )}

                <div className="flex gap-4">
                  <motion.button
                    onClick={startGame}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <RotateCcw className="w-5 h-5" />
                    PLAY AGAIN
                  </motion.button>
                  <motion.button
                    onClick={() => setGameState('menu')}
                    className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-8 rounded-full text-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    MENU
                  </motion.button>
                </div>
              </motion.div>
            </div>
          )}
        </div>

        {/* Controls Info */}
        <div className="mt-4 flex justify-between items-center text-gray-400 text-sm">
          <div className="flex gap-4">
            <span>⬅️ ➡️ or A D to move</span>
            <span>ESC to pause</span>
          </div>
          <button
            onClick={() => setMuted(!muted)}
            className="hover:text-white transition-colors"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
