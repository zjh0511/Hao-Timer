import React from 'react';
import { X, Play, Pause, Check, Volume2, ShieldCheck, Sparkles } from 'lucide-react';
import { MUSIC_TRACKS } from '../audio/tracksData';

export const MusicSelectorModal = ({
  isOpen,
  onClose,
  selectedTrackId,
  onSelectTrack,
  musicVolume,
  onMusicVolumeChange,
  sfxVolume,
  onSfxVolumeChange,
  isPlaying,
  onTogglePlayPreview
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <Sparkles color="var(--accent-cyan)" size={24} />
            背景音樂庫 (免費開源可商用)
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Volume Sliders */}
        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="volume-slider-group">
            <div className="slider-label">
              <span><Volume2 size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />背景音樂音量</span>
              <span>{Math.round(musicVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={musicVolume}
              onChange={(e) => onMusicVolumeChange(parseFloat(e.target.value))}
            />
          </div>

          <div className="volume-slider-group">
            <div className="slider-label">
              <span>提示/鬧鐘音量</span>
              <span>{Math.round(sfxVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={sfxVolume}
              onChange={(e) => onSfxVolumeChange(parseFloat(e.target.value))}
            />
          </div>
        </div>

        {/* Track List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={16} color="var(--accent-emerald)" />
            所有音訊皆來自 CC0 公眾領域或可商用開源授權
          </div>

          {MUSIC_TRACKS.map((track) => {
            const isSelected = selectedTrackId === track.id;
            return (
              <div
                key={track.id}
                className={`track-item-card ${isSelected ? 'active' : ''}`}
                onClick={() => onSelectTrack(track)}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, paddingRight: '10px' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                    {track.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {track.description}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', display: 'flex', gap: '8px', marginTop: '2px' }}>
                    <span>授權：{track.license}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {isSelected && (
                    <button
                      className="icon-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePlayPreview();
                      }}
                      style={{ background: 'var(--accent-cyan)', color: '#000' }}
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                  )}
                  {isSelected && <Check size={20} color="var(--accent-cyan)" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
