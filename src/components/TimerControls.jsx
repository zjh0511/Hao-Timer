import React from 'react';
import { Play, Pause, RotateCcw, Plus } from 'lucide-react';

export const TimerControls = ({
  timerState,
  onStart,
  onPause,
  onReset,
  onAddMinutes
}) => {
  const isRunning = timerState === 'running' || timerState === 'warning';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
      <div className="controls-group">
        {/* Reset Button */}
        <button
          className="btn-secondary-action"
          onClick={onReset}
          title="重設"
        >
          <RotateCcw size={22} />
        </button>

        {/* Primary Play / Pause Toggle Button */}
        {isRunning ? (
          <button
            className="btn-primary-action"
            onClick={onPause}
            title="暫停"
            style={{ background: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)' }}
          >
            <Pause size={32} />
          </button>
        ) : (
          <button
            className="btn-primary-action"
            onClick={onStart}
            title="開始計時"
          >
            <Play size={32} style={{ marginLeft: '4px' }} />
          </button>
        )}
      </div>

      {/* Quick Time Add Buttons */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          className="btn-quick-add"
          onClick={() => onAddMinutes(1)}
        >
          <Plus size={12} style={{ display: 'inline', marginRight: '2px' }} /> 1 分鐘
        </button>
        <button
          className="btn-quick-add"
          onClick={() => onAddMinutes(5)}
        >
          <Plus size={12} style={{ display: 'inline', marginRight: '2px' }} /> 5 分鐘
        </button>
      </div>
    </div>
  );
};
