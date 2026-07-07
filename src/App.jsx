import React, { useState, useEffect } from 'react';
import { translations } from './translations';
import { initialActionItems, anomaliesData } from './mockData';

export default function App() {
  const [lang, setLang] = useState('en');
  const [isDark, setIsDark] = useState(true);
  const [lowBandwidth, setLowBandwidth] = useState(false);
  
  // Action items queue
  const [items, setItems] = useState(initialActionItems);
  const [focusedIndex, setFocusedIndex] = useState(0);

  // Live ticking metrics
  const [liveMetric, setLiveMetric] = useState(82.4);
  const [metricHistory, setMetricHistory] = useState([74, 82, 86, 79, 81, 84, 82.4]);
  const [activeSessions, setActiveSessions] = useState(1402);

  const t = translations[lang];

  // Tick live metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetric(prev => {
        const delta = (Math.random() - 0.5) * 6;
        const next = Math.max(10, Math.min(250, parseFloat((prev + delta).toFixed(1))));
        setMetricHistory(h => [...h.slice(1), next]);
        return next;
      });
      // Increment/decrement sessions slightly
      setActiveSessions(prev => prev + Math.floor((Math.random() - 0.5) * 4));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Sync theme config
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      const itemsLength = items.length;
      if (itemsLength === 0) return;

      switch (e.key.toLowerCase()) {
        case 'j':
          e.preventDefault();
          setFocusedIndex(prev => (prev + 1) % itemsLength);
          break;
        case 'k':
          e.preventDefault();
          setFocusedIndex(prev => (prev - 1 + itemsLength) % itemsLength);
          break;
        case 'a':
          e.preventDefault();
          handleAction(items[focusedIndex].id, 'approved');
          break;
        case 'h':
          e.preventDefault();
          handleAction(items[focusedIndex].id, 'held');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, items]);

  const handleAction = (id, newStatus) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleReset = () => {
    setItems(initialActionItems);
    setFocusedIndex(0);
  };

  const pendingCount = items.filter(i => i.status === 'pending').length;

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans selection:bg-primary/30 selection:text-white overflow-hidden h-screen transition-colors duration-300 ${
      isDark ? 'bg-[#0d0d15] text-[#e4e1ed]' : 'bg-[#f8fafc] text-slate-800'
    }`}>
      
      {/* Top Banner (Confidentiality) */}
      <div className={`text-[10px] text-center py-1 px-4 font-mono font-semibold tracking-wider transition-colors border-b ${
        isDark 
          ? 'bg-slate-950 text-slate-500 border-white/5' 
          : 'bg-indigo-50 text-indigo-700 border-indigo-100'
      }`}>
        CONFIDENTIAL ⋅ POTENS IT SERVICES AND CONSULTANCY PVT. LTD. ⋅ PUNE
      </div>

      {/* TopNavBar */}
      <header className={`w-full bg-surface/60 backdrop-blur-2xl border-b border-white/10 shadow-lg px-4 md:px-6 h-16 flex justify-between items-center z-50 transition-colors ${
        isDark ? 'bg-[#13131b]/60' : 'bg-white/80 border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded bg-primary/15 flex items-center justify-center text-primary shadow-lg shadow-primary/10">
            <span className="material-symbols-outlined text-[20px] md:text-[24px]">hub</span>
          </div>
          <div className="flex flex-col">
            <h1 className="font-headline text-base md:text-lg font-bold tracking-tight text-[#6366f1] leading-tight">
              {t.title}
            </h1>
            <p className={`hidden md:block text-[10px] ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Action Controls in Header */}
        <div className="flex items-center gap-2 md:gap-4">
          
          {/* Low Bandwidth Toggle */}
          <button
            onClick={() => setLowBandwidth(!lowBandwidth)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-[10px] font-bold uppercase tracking-wider ${
              lowBandwidth
                ? 'bg-tertiary/20 text-tertiary border-tertiary/30'
                : isDark ? 'border-white/10 text-on-surface-variant hover:bg-white/5' : 'border-slate-300 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
            <span>{t.lowBandwidth}</span>
          </button>

          {/* Bilingual Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded border transition-all text-[11px] font-bold uppercase tracking-wider cursor-pointer ${
              isDark ? 'bg-surface-container/50 border-white/5 text-on-surface hover:bg-white/10' : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span className="material-symbols-outlined text-[16px] text-primary">language</span>
            <span>{lang === 'en' ? 'EN' : 'HI'}</span>
          </button>

          {/* System Pulse Indicator */}
          <div className={`flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-full border border-secondary/20 transition-all ${
            isDark ? '' : 'bg-emerald-50'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary pulse-dot"></span>
            <span className="hidden sm:inline text-secondary font-mono text-[9px] uppercase tracking-wider">
              {t.systemPulse}
            </span>
          </div>

          {/* Theme Switcher Button */}
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-2 rounded hover:bg-white/5 transition-colors text-on-surface-variant ${
              isDark ? 'text-[#c7c4d7]' : 'text-slate-600 hover:bg-slate-100'
            }`}
            title="Theme Toggle"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className={`p-2 rounded hover:bg-white/5 transition-colors text-on-surface-variant ${
              isDark ? 'text-[#c7c4d7]' : 'text-slate-600 hover:bg-slate-100'
            }`}
            title="Reset Queue"
          >
            <span className="material-symbols-outlined text-[20px]">restart_alt</span>
          </button>
        </div>
      </header>

      {/* Main Body Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left SideNavBar (Desktop version) */}
        <aside className={`hidden md:flex h-full w-[200px] lg:w-[240px] border-r flex-col py-6 transition-colors ${
          isDark ? 'border-white/10 bg-[#13131b]/40 backdrop-blur-xl' : 'border-slate-200 bg-white'
        }`}>
          <nav className="flex-1 px-3 space-y-1">
            <a className={`flex items-center gap-3 px-4 py-3 border-r-2 font-bold transition-all duration-200 ${
              isDark ? 'text-primary bg-primary/10 border-primary' : 'text-indigo-600 bg-indigo-50 border-indigo-600'
            }`} href="#">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="text-sm">{t.navHome}</span>
            </a>
            <a className={`flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all duration-200 ${
              isDark ? 'text-on-surface-variant hover:text-on-surface' : 'text-slate-600 hover:bg-slate-50'
            }`} href="#">
              <span className="material-symbols-outlined">dns</span>
              <span className="text-sm">{t.navClusters}</span>
            </a>
            <a className={`flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all duration-200 ${
              isDark ? 'text-on-surface-variant hover:text-on-surface' : 'text-slate-600 hover:bg-slate-50'
            }`} href="#">
              <span className="material-symbols-outlined">hub</span>
              <span className="text-sm">{t.navNetwork}</span>
            </a>
            <a className={`flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all duration-200 ${
              isDark ? 'text-on-surface-variant hover:text-on-surface' : 'text-slate-600 hover:bg-slate-50'
            }`} href="#">
              <span className="material-symbols-outlined">shield</span>
              <span className="text-sm">{t.navSecurity}</span>
            </a>
            <a className={`flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all duration-200 ${
              isDark ? 'text-on-surface-variant hover:text-on-surface' : 'text-slate-600 hover:bg-slate-50'
            }`} href="#">
              <span className="material-symbols-outlined">terminal</span>
              <span className="text-sm">{t.navLogs}</span>
            </a>
          </nav>
          
          <div className="px-3 border-t border-white/10 pt-4 space-y-1">
            <a className={`flex items-center gap-3 px-4 py-2 hover:bg-white/5 rounded transition-all duration-200 ${
              isDark ? 'text-on-surface-variant' : 'text-slate-600 hover:bg-slate-50'
            }`} href="#">
              <span className="material-symbols-outlined text-[18px]">settings</span>
              <span className="text-xs uppercase font-mono tracking-wider">{t.navSettings}</span>
            </a>
            <a className={`flex items-center gap-3 px-4 py-2 hover:bg-white/5 rounded transition-all duration-200 ${
              isDark ? 'text-on-surface-variant' : 'text-slate-600 hover:bg-slate-50'
            }`} href="#">
              <span className="material-symbols-outlined text-[18px]">help_outline</span>
              <span className="text-xs uppercase font-mono tracking-wider">{t.navSupport}</span>
            </a>
          </div>
        </aside>

        {/* Bottom Nav Bar (Mobile version) */}
        <nav className={`md:hidden fixed bottom-0 left-0 right-0 h-16 border-t flex items-center justify-around z-50 px-4 transition-colors ${
          isDark ? 'bg-[#1f1f27]/90 backdrop-blur-2xl border-white/10' : 'bg-white/95 border-slate-200 shadow-lg'
        }`}>
          <a className="flex flex-col items-center gap-1 text-primary" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-[9px] font-mono tracking-tight">{t.navHome}</span>
          </a>
          <a className={`flex flex-col items-center gap-1 ${isDark ? 'text-on-surface-variant' : 'text-slate-600'}`} href="#">
            <span className="material-symbols-outlined">dns</span>
            <span className="text-[9px] font-mono tracking-tight">{t.navClusters}</span>
          </a>
          <a className={`flex flex-col items-center gap-1 ${isDark ? 'text-on-surface-variant' : 'text-slate-600'}`} href="#">
            <span className="material-symbols-outlined">shield</span>
            <span className="text-[9px] font-mono tracking-tight">{t.navSecurity}</span>
          </a>
          <a className={`flex flex-col items-center gap-1 ${isDark ? 'text-on-surface-variant' : 'text-slate-600'}`} href="#">
            <span className="material-symbols-outlined">menu</span>
            <span className="text-[9px] font-mono tracking-tight">MENU</span>
          </a>
        </nav>

        {/* Content Canvas */}
        <main className={`w-full md:ml-0 flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 pb-24 md:pb-8 transition-colors ${
          isDark ? 'bg-[#0d0d15]' : 'bg-slate-50/50'
        }`}>
          
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Main Panel (8 Columns on PC) */}
            <section className="col-span-1 lg:col-span-8 flex flex-col gap-6">
              
              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Metric 1: TPS */}
                <div className={`p-4 rounded-xl border glass-surface transition-all ${
                  isDark ? 'border-white/5 bg-[#1f1f27]/40' : 'bg-white border-slate-200'
                }`}>
                  <span className={`font-mono text-[10px] uppercase tracking-widest ${
                    isDark ? 'text-on-surface-variant' : 'text-slate-500'
                  }`}>{t.tpsTitle}</span>
                  <div className="flex items-end justify-between mt-2">
                    <span className={`text-2xl font-mono font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                      {liveMetric} <span className={`text-xs font-normal ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>TPS</span>
                    </span>
                    
                    {/* Small history visualizer (Suppressed in low-bandwidth mode) */}
                    {!lowBandwidth && (
                      <div className="flex items-end gap-1 h-8">
                        {metricHistory.map((val, idx) => {
                          const min = 10;
                          const max = 250;
                          const pct = ((val - min) / (max - min)) * 100;
                          return (
                            <div
                              key={idx}
                              style={{ height: `${Math.max(10, pct)}%` }}
                              className={`w-1 transition-all duration-300 ${
                                idx === metricHistory.length - 1 ? 'bg-primary' : 'bg-primary/30'
                              }`}
                            ></div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Metric 2: Sessions */}
                <div className={`p-4 rounded-xl border glass-surface transition-all ${
                  isDark ? 'border-white/5 bg-[#1f1f27]/40' : 'bg-white border-slate-200'
                }`}>
                  <span className={`font-mono text-[10px] uppercase tracking-widest ${
                    isDark ? 'text-on-surface-variant' : 'text-slate-500'
                  }`}>{t.sessionsTitle}</span>
                  <div className="mt-2 flex items-center gap-3">
                    <span className={`text-2xl font-mono font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>{activeSessions}</span>
                    <span className="text-secondary text-xs font-bold font-mono">↑ 12%</span>
                  </div>
                </div>

                {/* Metric 3: Remainder Action Items */}
                <div className={`p-4 rounded-xl border glass-surface transition-all ${
                  isDark ? 'border-white/5 bg-[#1f1f27]/40' : 'bg-white border-slate-200'
                }`}>
                  <span className={`font-mono text-[10px] uppercase tracking-widest ${
                    isDark ? 'text-on-surface-variant' : 'text-slate-500'
                  }`}>{t.itemsTitle}</span>
                  <div className="mt-2 flex items-center justify-between">
                    <span className={`text-2xl font-mono font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>{pendingCount} / {items.length}</span>
                    <span className={`px-2 py-0.5 rounded border font-mono text-[10px] tracking-tighter ${
                      pendingCount > 0 
                        ? 'bg-tertiary/20 text-tertiary border-tertiary/30' 
                        : 'bg-secondary/20 text-secondary border-secondary/30'
                    }`}>
                      {pendingCount > 0 ? t.alertAmber : t.alertGreen}
                    </span>
                  </div>
                </div>

              </div>

              {/* Directives Section */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-lg tracking-tight">{t.directivesTitle}</h2>
                  <span className={`text-[10px] font-mono tracking-wider ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>
                    {t.directivesFilter}
                  </span>
                </div>

                {/* Keyboard Shortcuts banner */}
                <div className={`text-xs p-3 rounded-lg border flex items-center gap-2 transition-colors ${
                  isDark 
                    ? 'bg-primary/10 border-primary/20 text-indigo-400' 
                    : 'bg-indigo-50 border-indigo-200 text-indigo-800'
                }`}>
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  <span>{t.keyboardHelp}</span>
                </div>

                {/* Directives list */}
                {items.length === 0 ? (
                  <div className="text-center py-10 text-slate-400 glass-surface rounded-xl">
                    {t.noActionsLeft}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((item, idx) => {
                      const isFocused = idx === focusedIndex;
                      
                      return (
                        <div
                          key={item.id}
                          onClick={() => setFocusedIndex(idx)}
                          className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-200 cursor-pointer relative ${
                            isFocused
                              ? isDark
                                ? 'border-primary/50 bg-[#1f1f27]/60 shadow-lg shadow-primary/15 ring-1 ring-primary/50 active-ring'
                                : 'border-primary bg-indigo-50/50 shadow-md ring-1 ring-primary active-ring'
                              : isDark
                                ? 'border-transparent bg-[#1f1f27]/30 hover:border-white/10'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          {/* Selected Left indicator */}
                          {isFocused && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                          )}

                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded flex items-center justify-center transition-colors ${
                              isFocused 
                                ? 'bg-primary/20 text-primary' 
                                : isDark ? 'bg-white/5 text-on-surface-variant' : 'bg-slate-100 text-slate-600'
                            }`}>
                              <span className="material-symbols-outlined">{item.icon}</span>
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-[10px] text-primary uppercase tracking-wider">{item.category}</span>
                                <span className="text-on-surface-variant text-[10px]">•</span>
                                <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-800'}`}>
                                  {item[lang].title}
                                </span>
                              </div>
                              <p className={`text-xs mt-1 font-mono ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>
                                {item[lang].context}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between md:justify-end gap-3 flex-wrap">
                            
                            {/* Directive status label */}
                            <span className={`px-2 py-0.5 rounded border font-mono text-[10px] tracking-wide ${
                              item.status === 'approved'
                                ? 'bg-secondary/15 text-secondary border-secondary/20'
                                : item.status === 'held'
                                  ? 'bg-tertiary/15 text-tertiary border-tertiary/20'
                                  : item.badge === 'CRITICAL'
                                    ? 'bg-red-500/15 text-red-500 border-red-500/20 font-bold'
                                    : item.badge === 'STAGED'
                                      ? 'bg-sky-500/15 text-sky-500 border-sky-500/20'
                                      : isDark ? 'bg-white/5 border-white/10 text-on-surface-variant' : 'bg-slate-100 border-slate-300 text-slate-600'
                            }`}>
                              {item.status === 'approved' 
                                ? t.statusSuccess 
                                : item.status === 'held' 
                                  ? t.statusHeld 
                                  : item.badge}
                            </span>

                            {/* Action controllers */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAction(item.id, 'approved');
                                }}
                                className={`px-4 py-1.5 rounded font-bold text-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer ${
                                  item.status === 'approved'
                                    ? 'bg-secondary text-white shadow-sm shadow-secondary/10'
                                    : 'bg-secondary/25 hover:bg-secondary text-secondary hover:text-white border border-secondary/20'
                                }`}
                              >
                                {item.category === 'Security' ? t.btnResolve : item.category === 'Infrastructure' ? t.btnDeploy : t.btnApprove}
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAction(item.id, 'held');
                                }}
                                className={`px-4 py-1.5 rounded font-bold text-xs hover:bg-white/10 transition-all cursor-pointer ${
                                  item.status === 'held'
                                    ? 'bg-tertiary text-white shadow-sm shadow-tertiary/10 border border-tertiary/20'
                                    : isDark ? 'bg-white/5 text-on-surface-variant border border-white/10' : 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200'
                                }`}
                              >
                                {t.btnHold}
                              </button>
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* Sidebar (4 Columns on PC) */}
            <aside className="col-span-1 lg:col-span-4 flex flex-col gap-6">
              
              {/* Active Anomalies stream logs */}
              <div className={`p-6 rounded-xl border glass-surface flex flex-col gap-4 transition-all ${
                isDark ? 'border-white/5 bg-[#1f1f27]/40' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center justify-between">
                  <h3 className={`font-bold text-sm uppercase tracking-widest ${
                    isDark ? 'text-on-surface-variant' : 'text-slate-600'
                  }`}>{t.anomaliesTitle}</h3>
                  <span className={`px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-wider ${
                    isDark ? 'bg-white/5 text-on-surface-variant' : 'bg-slate-100 text-slate-500'
                  }`}>{t.anomaliesStream}</span>
                </div>
                
                <div className="space-y-4 font-mono">
                  {anomaliesData.map(anom => {
                    const isCritical = anom.severity === 'CRITICAL';
                    const isWarning = anom.severity === 'WARNING';
                    
                    return (
                      <div
                        key={anom.id}
                        className={`flex flex-col gap-1 border-l-2 pl-3 ${
                          isCritical 
                            ? 'border-red-500' 
                            : isWarning ? 'border-amber-500' : 'border-indigo-500'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-bold ${
                            isCritical 
                              ? 'text-red-400' 
                              : isWarning ? 'text-amber-500' : 'text-primary'
                          }`}>{anom.id}</span>
                          <span className={`text-[9px] ${isDark ? 'text-on-surface-variant' : 'text-slate-400'}`}>{anom.timestamp}</span>
                        </div>
                        <p className={`text-xs leading-tight ${isDark ? 'text-on-surface' : 'text-slate-700'}`}>
                          {anom[lang].description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <button className={`w-full py-2 rounded border text-[10px] font-mono uppercase tracking-widest transition-colors mt-2 cursor-pointer ${
                  isDark 
                    ? 'bg-white/5 hover:bg-white/10 border-white/5 text-on-surface-variant' 
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-300 text-slate-600'
                }`}>
                  {t.viewLogsBtn}
                </button>
              </div>

              {/* Quick Access Keyboard Helpers */}
              <div className={`p-6 rounded-xl border glass-surface flex flex-col gap-4 transition-all ${
                isDark ? 'border-white/5 bg-[#1f1f27]/40' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <h3 className={`font-bold text-sm uppercase tracking-widest ${
                  isDark ? 'text-on-surface-variant' : 'text-slate-600'
                }`}>{t.quickAccessTitle}</h3>
                
                <div className="grid grid-cols-1 gap-1 font-mono">
                  <div className="flex items-center justify-between p-1.5 rounded hover:bg-white/5 transition-colors">
                    <span className={`text-xs ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>
                      {t.nextInstruction}
                    </span>
                    <kbd className={`px-2 py-0.5 rounded shadow text-[10px] min-w-[28px] text-center transition-colors ${
                      isDark ? 'bg-surface-container-high border-t border-white/10 text-on-surface' : 'bg-slate-100 border border-slate-300 text-slate-800'
                    }`}>J</kbd>
                  </div>
                  <div className="flex items-center justify-between p-1.5 rounded hover:bg-white/5 transition-colors">
                    <span className={`text-xs ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>
                      {t.prevInstruction}
                    </span>
                    <kbd className={`px-2 py-0.5 rounded shadow text-[10px] min-w-[28px] text-center transition-colors ${
                      isDark ? 'bg-surface-container-high border-t border-white/10 text-on-surface' : 'bg-slate-100 border border-slate-300 text-slate-800'
                    }`}>K</kbd>
                  </div>
                  <div className="flex items-center justify-between p-1.5 rounded hover:bg-white/5 transition-colors">
                    <span className={`text-xs ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>
                      {t.approveFocused}
                    </span>
                    <kbd className={`px-2 py-0.5 rounded shadow text-[10px] min-w-[28px] text-center transition-colors ${
                      isDark ? 'bg-surface-container-high border-t border-white/10 text-on-surface' : 'bg-slate-100 border border-slate-300 text-slate-800'
                    }`}>A</kbd>
                  </div>
                  <div className="flex items-center justify-between p-1.5 rounded hover:bg-white/5 transition-colors">
                    <span className={`text-xs ${isDark ? 'text-on-surface-variant' : 'text-slate-500'}`}>
                      {t.holdFocused}
                    </span>
                    <kbd className={`px-2 py-0.5 rounded shadow text-[10px] min-w-[28px] text-center transition-colors ${
                      isDark ? 'bg-surface-container-high border-t border-white/10 text-on-surface' : 'bg-slate-100 border border-slate-300 text-slate-800'
                    }`}>H</kbd>
                  </div>
                </div>
              </div>

              {/* Telemetry Radar Scanner (Suppressed in low-bandwidth mode) */}
              {!lowBandwidth && (
                <div className={`p-6 rounded-xl border glass-surface flex flex-col gap-4 flex-1 min-h-[160px] transition-all ${
                  isDark ? 'border-white/5 bg-[#1f1f27]/40' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <h3 className={`font-bold text-sm uppercase tracking-widest ${
                    isDark ? 'text-on-surface-variant' : 'text-slate-600'
                  }`}>{t.telemetryTitle}</h3>
                  
                  <div className={`flex-1 rounded flex flex-col items-center justify-center p-6 border relative overflow-hidden transition-all ${
                    isDark ? 'bg-slate-950/80 border-white/5' : 'bg-slate-100 border-slate-200'
                  }`}>
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                      backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)',
                      backgroundSize: '16px 16px'
                    }}></div>
                    <span className="material-symbols-outlined text-primary text-[40px] animate-pulse">radar</span>
                    <p className={`mt-3 font-mono text-[9px] uppercase tracking-widest ${
                      isDark ? 'text-on-surface-variant' : 'text-slate-500'
                    }`}>{t.scanningNodes}</p>
                  </div>
                </div>
              )}

            </aside>

          </div>

        </main>

      </div>

      {/* Footer copyright */}
      <footer className={`px-6 py-4 text-center text-xs border-t transition-colors pb-24 md:pb-4 ${
        isDark ? 'border-white/5 text-slate-500 bg-[#0d0d15]' : 'border-slate-200 text-slate-400 bg-white'
      }`}>
        <p>© 2026 POTENS IT Services and Consultancy Pvt. Ltd. Pune. All rights reserved.</p>
      </footer>

    </div>
  );
}
