import React from 'react';
import { Bell, AlertTriangle, CheckCircle } from 'lucide-react';

export const TimerDisplay = ({
  timeLeft,
  totalDuration,
  timerState, // 'idle' | 'running' | 'paused' | 'warning' | 'finished'
  tag
}) => {
  // Calculate SVG stroke progress
  const radius = 125;
  const circumference = 2 * Math.PI * radius;
  const progress = totalDuration > 0 ? (timeLeft / totalDuration) : 1;
  const strokeDashoffset = circumference * (1 - progress);

  // Format time digits
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    const pad = (n) => String(n).padStart(2, '0');

    if (hrs > 0) {
      return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    }
    return `${pad(mins)}:${pad(secs)}`;
  };

  const getMeterClass = () => {
    if (timerState === 'finished') return 'radial-meter finished';
    if (timerState === 'warning') return 'radial-meter warning';
    return 'radial-meter normal';
  };

  return (
    <div className="radial-progress-wrapper">
      <svg className="radial-svg" viewBox="0 0 300 300">
        <defs>
          <linearGradient id="cyanPurpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        <circle
          className="radial-bg"
          cx="150"
          cy="150"
          r={radius}
        />
        <circle
          className={getMeterClass()}
          cx="150"
          cy="150"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>

      <div className="timer-inner-content">
        <div className="timer-digits">{formatTime(timeLeft)}</div>
        {tag && <div className="timer-tag">{tag}</div>}

        {/* State Badges */}
        {timerState === 'warning' && (
          <div className="timer-status-badge warning">
            <AlertTriangle size={14} /> 時間即將倒數結束
          </div>
        )}
        {timerState === 'finished' && (
          <div className="timer-status-badge finished">
            <CheckCircle size={14} /> 計時完成！
          </div>
        )}
        {timerState === 'running' && (
          <div className="timer-status-badge">
            <Bell size={14} /> 專注進行中
          </div>
        )}
      </div>
    </div>
  );
};
