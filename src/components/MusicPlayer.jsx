import React from 'react';
import { Music, Volume2, VolumeX, ListMusic } from 'lucide-react';

export const MusicPlayer = ({
  currentTrack,
  isPlaying,
  isMuted,
  onToggleMute,
  onOpenSelector
}) => {
  return (
    <div className="music-bar-card">
      <div className="music-info">
        <div className={`music-disc-icon ${isPlaying ? 'spinning' : ''}`}>
          <Music size={20} />
        </div>
        <div className="music-text-details">
          <div className="music-track-title">
            {currentTrack ? currentTrack.title : '未選擇背景音樂'}
          </div>
          <div className="music-license-tag">
            {currentTrack ? currentTrack.license : '免費開源可商用'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          className="icon-btn"
          onClick={onToggleMute}
          title={isMuted ? '解除靜音' : '靜音背景音樂'}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        <button
          className="icon-btn"
          onClick={onOpenSelector}
          title="選擇背景音樂"
          style={{ background: 'rgba(56, 189, 248, 0.15)', borderColor: 'var(--accent-cyan)' }}
        >
          <ListMusic size={20} color="var(--accent-cyan)" />
        </button>
      </div>
    </div>
  );
};
