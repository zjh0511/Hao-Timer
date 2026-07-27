import React from 'react';
import { X, Smartphone, Share, PlusSquare, Compass, Terminal, Cpu } from 'lucide-react';

export const iOSInstallGuide = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <Smartphone color="var(--accent-cyan)" size={24} />
            iPhone / iPad 安裝與移植指南
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Method 1: Safari PWA (Instant One-Tap Install without Mac) */}
        <div style={{ background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.2)', padding: '16px', borderRadius: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={20} />
            方法一：Safari 免電腦 1 秒加入 iPhone/iPad 主畫面 (PWA)
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>
            <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>在 iPhone 或 iPad 上開啟 Safari 瀏覽器連至本網址。</li>
              <li>點擊 Safari 下方工具列的 <strong>分享按鈕 <Share size={14} style={{ verticalAlign: 'middle' }} /></strong>。</li>
              <li>向下捲動並點選 <strong>「加入主畫面」 <PlusSquare size={14} style={{ verticalAlign: 'middle' }} /></strong>。</li>
              <li>即可像原生 iOS App 一樣擁有獨立圖示、全螢幕運作與背景聲音！</li>
            </ol>
          </div>
        </div>

        {/* Method 2: Native iOS App Conversion via Capacitor */}
        <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '16px', borderRadius: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={20} />
            方法二：打包成 Xcode / Capacitor 原生 iOS 應用程式 (.ipa)
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            專案根目錄已設定好 iOS Capacitor 配置。可在終端機執行以下指令產生 Xcode 專案：
          </div>
          <div style={{ background: '#020617', padding: '12px', borderRadius: '12px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: '#38bdf8', overflowX: 'auto' }}>
            npm install @capacitor/core @capacitor/cli @capacitor/ios<br/>
            npx cap init Timer App com.example.timer<br/>
            npm run build<br/>
            npx cap add ios<br/>
            npx cap open ios
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            width: '100%',
            background: 'rgba(255, 255, 255, 0.1)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '14px',
            padding: '12px',
            fontSize: '0.95rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          我瞭解了
        </button>
      </div>
    </div>
  );
};
