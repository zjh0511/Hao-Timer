import React from 'react';
import { Clock, Sliders } from 'lucide-react';

const PRESETS = [
  { label: '5 分鐘', seconds: 5 * 60 },
  { label: '10 分鐘', seconds: 10 * 60 },
  { label: '15 分鐘', seconds: 15 * 60 },
  { label: '25 分鐘 (番茄)', seconds: 25 * 60 },
  { label: '30 分鐘', seconds: 30 * 60 },
  { label: '60 分鐘', seconds: 60 * 60 },
];

export const PresetSelector = ({ currentDuration, onSelectPreset, onOpenCustomModal, isRunning }) => {
  return (
    <div className="presets-container">
      {PRESETS.map((preset) => {
        const isActive = currentDuration === preset.seconds;
        return (
          <button
            key={preset.seconds}
            className={`preset-pill ${isActive ? 'active' : ''}`}
            onClick={() => onSelectPreset(preset.seconds)}
            disabled={isRunning}
            style={{ opacity: isRunning ? 0.6 : 1 }}
          >
            <Clock size={14} />
            {preset.label}
          </button>
        );
      })}
      <button
        className="preset-pill"
        onClick={onOpenCustomModal}
        disabled={isRunning}
        style={{ opacity: isRunning ? 0.6 : 1 }}
      >
        <Sliders size={14} />
        自訂時間...
      </button>
    </div>
  );
};
