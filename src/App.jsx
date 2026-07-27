import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { TimerDisplay } from './components/TimerDisplay';
import { PresetSelector } from './components/PresetSelector';
import { TimerControls } from './components/TimerControls';
import { MusicPlayer } from './components/MusicPlayer';
import { MusicSelectorModal } from './components/MusicSelectorModal';
import { SettingsModal } from './components/SettingsModal';
import { iOSInstallGuide } from './components/iOSInstallGuide';
import { MUSIC_TRACKS } from './audio/tracksData';
import { audioEngine } from './audio/audioEngine';
import { Timer as TimerIcon, Settings, Smartphone, Volume2, VolumeX } from 'lucide-react';
import './styles/index.css';

export function App() {
  // Timer settings & state
  const [totalDuration, setTotalDuration] = useState(10 * 60); // 10 mins default
  const [timeLeft, setTimeLeft] = useState(10 * 60);
  const [timerState, setTimerState] = useState('idle'); // 'idle' | 'running' | 'paused' | 'warning' | 'finished'
  const [tag, setTag] = useState('專注 Focus');
  const [warningThreshold, setWarningThreshold] = useState(60); // 60 seconds warning

  // Music state
  const [selectedTrack, setSelectedTrack] = useState(MUSIC_TRACKS[0]); // Default to Rain synth
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.6);
  const [sfxVolume, setSfxVolume] = useState(0.8);

  // Modals
  const [isMusicModalOpen, setIsMusicModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isIOSGuideOpen, setIsIOSGuideOpen] = useState(false);

  const timerIntervalRef = useRef(null);

  // Synchronize Timer Countdown
  useEffect(() => {
    if (timerState === 'running' || timerState === 'warning') {
      timerIntervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            handleTimerComplete();
            return 0;
          }

          const nextTime = prev - 1;
          // Check for Warning threshold transition
          if (nextTime <= warningThreshold && timerState !== 'warning') {
            setTimerState('warning');
          }
          // Play warning chime on each second during warning state
          if (nextTime <= warningThreshold && nextTime > 0) {
            audioEngine.playWarningBeep();
          }

          return nextTime;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [timerState, warningThreshold]);

  // Handle completion
  const handleTimerComplete = () => {
    setTimerState('finished');
    setIsMusicPlaying(false);
    audioEngine.stopMusic();
    audioEngine.playAlarm();

    // Trigger celebration confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Actions
  const handleStartTimer = () => {
    if (timeLeft <= 0) {
      setTimeLeft(totalDuration);
    }
    const isWarning = timeLeft <= warningThreshold;
    setTimerState(isWarning ? 'warning' : 'running');

    // Start background music if not muted
    if (selectedTrack && !isMusicMuted) {
      audioEngine.playTrack(selectedTrack);
      setIsMusicPlaying(true);
    }
  };

  const handlePauseTimer = () => {
    setTimerState('paused');
    setIsMusicPlaying(false);
    audioEngine.stopMusic();
  };

  const handleResetTimer = () => {
    setTimerState('idle');
    setTimeLeft(totalDuration);
    setIsMusicPlaying(false);
    audioEngine.stopMusic();
  };

  const handleSelectPreset = (seconds) => {
    setTotalDuration(seconds);
    setTimeLeft(seconds);
    setTimerState('idle');
    setIsMusicPlaying(false);
    audioEngine.stopMusic();
  };

  const handleAddMinutes = (mins) => {
    const additionalSec = mins * 60;
    setTimeLeft((prev) => prev + additionalSec);
    setTotalDuration((prev) => prev + additionalSec);
    if (timerState === 'finished') {
      setTimerState('running');
    }
  };

  // Music handlers
  const handleSelectTrack = (track) => {
    setSelectedTrack(track);
    if (timerState === 'running' || timerState === 'warning') {
      audioEngine.playTrack(track);
      setIsMusicPlaying(true);
    }
  };

  const handleToggleMute = () => {
    const nextMute = !isMusicMuted;
    setIsMusicMuted(nextMute);
    if (nextMute) {
      audioEngine.stopMusic();
      setIsMusicPlaying(false);
    } else {
      if ((timerState === 'running' || timerState === 'warning') && selectedTrack) {
        audioEngine.playTrack(selectedTrack);
        setIsMusicPlaying(true);
      }
    }
  };

  const handleTogglePlayPreview = () => {
    if (isMusicPlaying) {
      audioEngine.stopMusic();
      setIsMusicPlaying(false);
    } else {
      if (selectedTrack) {
        audioEngine.playTrack(selectedTrack);
        setIsMusicPlaying(true);
      }
    }
  };

  const handleMusicVolumeChange = (val) => {
    setMusicVolume(val);
    audioEngine.setMusicVolume(val);
  };

  const handleSfxVolumeChange = (val) => {
    setSfxVolume(val);
    audioEngine.setSfxVolume(val);
  };

  const handleSaveCustomTimer = (totalSec, newTag) => {
    setTotalDuration(totalSec);
    setTimeLeft(totalSec);
    if (newTag) setTag(newTag);
    setTimerState('idle');
    audioEngine.stopMusic();
  };

  // App container state class
  const getContainerStateClass = () => {
    if (timerState === 'finished') return 'app-container state-finished';
    if (timerState === 'warning') return 'app-container state-warning';
    return 'app-container';
  };

  return (
    <div className={getContainerStateClass()}>
      {/* Header */}
      <header className="app-header">
        <div className="brand-title">
          <TimerIcon color="var(--accent-cyan)" size={24} />
          <span>專注計時器</span>
        </div>
        <div className="header-actions">
          <button
            className="icon-btn"
            onClick={() => setIsIOSGuideOpen(true)}
            title="iPhone/iPad 安裝指南"
          >
            <Smartphone size={20} color="var(--accent-cyan)" />
          </button>
          <button
            className="icon-btn"
            onClick={() => setIsSettingsOpen(true)}
            title="計時器設定"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Main Timer Body */}
      <main className="main-timer-section">
        <TimerDisplay
          timeLeft={timeLeft}
          totalDuration={totalDuration}
          timerState={timerState}
          tag={tag}
        />

        {/* Preset selection pills */}
        <PresetSelector
          currentDuration={totalDuration}
          onSelectPreset={handleSelectPreset}
          onOpenCustomModal={() => setIsSettingsOpen(true)}
          isRunning={timerState === 'running' || timerState === 'warning'}
        />

        {/* Main Control buttons */}
        <TimerControls
          timerState={timerState}
          onStart={handleStartTimer}
          onPause={handlePauseTimer}
          onReset={handleResetTimer}
          onAddMinutes={handleAddMinutes}
        />
      </main>

      {/* Background Music Bar */}
      <MusicPlayer
        currentTrack={selectedTrack}
        isPlaying={isMusicPlaying}
        isMuted={isMusicMuted}
        onToggleMute={handleToggleMute}
        onOpenSelector={() => setIsMusicModalOpen(true)}
      />

      {/* Music Selector Modal */}
      <MusicSelectorModal
        isOpen={isMusicModalOpen}
        onClose={() => setIsMusicModalOpen(false)}
        selectedTrackId={selectedTrack ? selectedTrack.id : null}
        onSelectTrack={handleSelectTrack}
        musicVolume={musicVolume}
        onMusicVolumeChange={handleMusicVolumeChange}
        sfxVolume={sfxVolume}
        onSfxVolumeChange={handleSfxVolumeChange}
        isPlaying={isMusicPlaying}
        onTogglePlayPreview={handleTogglePlayPreview}
      />

      {/* Custom Timer Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSaveCustomTimer={handleSaveCustomTimer}
        warningSeconds={warningThreshold}
        onUpdateWarningSeconds={setWarningThreshold}
      />

      {/* iOS App Installation Guide Modal */}
      <iOSInstallGuide
        isOpen={isIOSGuideOpen}
        onClose={() => setIsIOSGuideOpen(false)}
      />
    </div>
  );
}

export default App;
