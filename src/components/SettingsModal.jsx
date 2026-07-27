import React, { useState } from 'react';
import { X, Sliders, AlertCircle, Tag } from 'lucide-react';

export const SettingsModal = ({
  isOpen,
  onClose,
  onSaveCustomTimer,
  warningSeconds,
  onUpdateWarningSeconds
}) => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(10);
  const [seconds, setSeconds] = useState(0);
  const [tag, setTag] = useState('專注 Focus');

  if (!isOpen) return null;

  const handleSave = () => {
    const totalSec = hours * 3600 + minutes * 60 + seconds;
    if (totalSec <= 0) return;
    onSaveCustomTimer(totalSec, tag);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <Sliders color="var(--accent-purple)" size={24} />
            自訂時間與進階設定
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Time Picker Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            設定倒數計時時間：
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>小時</span>
              <input
                type="number"
                min="0"
                max="23"
                value={hours}
                onChange={(e) => setHours(Math.max(0, parseInt(e.target.value) || 0))}
                style={{
                  width: '100%',
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '10px',
                  color: '#fff',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>分鐘</span>
              <input
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(Math.max(0, parseInt(e.target.value) || 0))}
                style={{
                  width: '100%',
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '10px',
                  color: '#fff',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>秒鐘</span>
              <input
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={(e) => setSeconds(Math.max(0, parseInt(e.target.value) || 0))}
                style={{
                  width: '100%',
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '12px',
                  padding: '10px',
                  color: '#fff',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}
              />
            </div>
          </div>
        </div>

        {/* Tag Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Tag size={16} /> 計時標籤名稱：
          </div>
          <input
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="例如：讀書 Focus, 運動, 料理..."
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '12px',
              padding: '12px',
              color: '#fff',
              fontSize: '0.95rem'
            }}
          />
        </div>

        {/* Near Time-up Threshold */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlertCircle size={16} color="var(--accent-amber)" /> 「時間快到」變色/提示音觸發點：
          </div>
          <select
            value={warningSeconds}
            onChange={(e) => onUpdateWarningSeconds(parseInt(e.target.value))}
            style={{
              width: '100%',
              background: '#1e293b',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '12px',
              padding: '12px',
              color: '#fff',
              fontSize: '0.95rem'
            }}
          >
            <option value={10}>倒數最後 10 秒</option>
            <option value={30}>倒數最後 30 秒</option>
            <option value={60}>倒數最後 1 分鐘 (60 秒)</option>
            <option value={120}>倒數最後 2 分鐘 (120 秒)</option>
            <option value={300}>倒數最後 5 分鐘 (300 秒)</option>
          </select>
        </div>

        <button
          onClick={handleSave}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '14px',
            padding: '14px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '10px'
          }}
        >
          儲存並套用
        </button>
      </div>
    </div>
  );
};
