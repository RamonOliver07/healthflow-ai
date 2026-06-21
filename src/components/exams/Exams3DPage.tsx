import React, { useState, useCallback, useEffect } from 'react';
import {
  Microscope, RotateCcw, ZoomIn, ZoomOut, Square, Contrast, PenTool,
  Ruler, GitCompare, Download, ChevronLeft, ChevronRight, Circle,
  AlertTriangle, FileText, Eye, Clock, Brain, Box, Layers, Focus,
  Move3D, Scissors, Crosshair, Maximize2, Minimize2, Play, Pause,
  Save, Send, Settings, Info, X, Check, Activity, Zap, Shield,
  ChevronUp, ChevronDown, MoreVertical, MessageCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockExamResults, mockPatients } from '../../data/mockData';

const Exams3DPage: React.FC = () => {
  const { darkMode } = useApp();
  const [selectedExamId, setSelectedExamId] = useState(mockExamResults[0]?.id || '');
  const [rotation, setRotation] = useState({ x: -15, y: 25 });
  const [zoom, setZoom] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [brightness, setBrightness] = useState(100);
  const [activeTool, setActiveTool] = useState<string>('rotate');
  const [showComparison, setShowComparison] = useState(false);
  const [note, setNote] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [currentSlice, setCurrentSlice] = useState(64);
  const [totalSlices] = useState(128);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);
  const [showAIChat, setShowAIChat] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [measurementMode, setMeasurementMode] = useState(false);
  const [measurements, setMeasurements] = useState<{start: {x: number, y: number}, end: {x: number, y: number} | null}[]>([]);
  const [annotations, setAnnotations] = useState<{x: number, y: number, label: string}[]>([]);
  const [viewMode, setViewMode] = useState<'3d' | 'axial' | 'coronal' | 'sagittal'>('3d');
  const [showReport, setShowReport] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const selectedExam = mockExamResults.find(e => e.id === selectedExamId);
  const selectedPatient = selectedExam ? mockPatients.find(p => p.id === selectedExam.patientId) : null;

  const tools = [
    { id: 'rotate', label: 'Rotacionar', icon: <Move3D size={18} />, shortcut: 'R' },
    { id: 'zoom', label: 'Zoom', icon: <ZoomIn size={18} />, shortcut: 'Z' },
    { id: 'pan', label: 'Mover', icon: <Move3D size={18} />, shortcut: 'P' },
    { id: 'cut', label: 'Corte', icon: <Scissors size={18} />, shortcut: 'C' },
    { id: 'contrast', label: 'Contraste', icon: <Contrast size={18} />, shortcut: 'T' },
    { id: 'mark', label: 'Marcar', icon: <PenTool size={18} />, shortcut: 'M' },
    { id: 'measure', label: 'Medir', icon: <Ruler size={18} />, shortcut: 'D' },
    { id: 'compare', label: 'Comparar', icon: <GitCompare size={18} />, shortcut: 'B' },
  ];

  // Auto-play slices
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlice(prev => prev >= totalSlices ? 1 : prev + 1);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isPlaying, totalSlices]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (activeTool === 'rotate') {
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
    } else if (activeTool === 'mark' && e.currentTarget === e.target) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setAnnotations(prev => [...prev, { x, y, label: `Achado ${prev.length + 1}` }]);
    }
  }, [activeTool]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && activeTool === 'rotate') {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;
      setRotation(prev => ({
        x: Math.max(-90, Math.min(90, prev.x + deltaY * 0.3)),
        y: prev.y + deltaX * 0.3
      }));
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  }, [isDragging, activeTool, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Anatomical hotspots based on findings
  const hotspots = [
    { id: 'h1', x: 35, y: 40, severity: 'high', label: 'Lesão suspeita', finding: 'Nódulo pulmonar superior direito' },
    { id: 'h2', x: 55, y: 50, severity: 'medium', label: 'Área de interesse', finding: 'Opacidade em vidro fosco' },
    { id: 'h3', x: 45, y: 70, severity: 'low', label: 'Marcador', finding: 'Calcificação benigna' },
    { id: 'h4', x: 60, y: 35, severity: 'high', label: 'Alerta', finding: 'Realce anormal de contraste' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'from-red-500 to-rose-600';
      case 'medium': return 'from-amber-500 to-orange-600';
      case 'low': return 'from-cyan-500 to-blue-600';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  return (
    <div className="fixed inset-0 z-30 bg-slate-950 overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/30 via-slate-950 to-indigo-950/30" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        {/* Animated scan lines */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-line" />
        </div>
      </div>

      {/* Top header bar */}
      <div className="relative z-10 h-14 bg-slate-900/80 backdrop-blur-xl border-b border-cyan-900/30 flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          {/* Logo area */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Microscope size={20} className="text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 border-2 border-slate-900 flex items-center justify-center">
                <Zap size={8} className="text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                3D Medical Imaging
              </h1>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Activity size={10} className="text-cyan-500" />
                Advanced Analysis Engine v3.0
              </p>
            </div>
          </div>

          {/* Patient info */}
          {selectedPatient && (
            <div className="flex items-center gap-4 px-5 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                <FileText size={16} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{selectedPatient.name}</p>
                <p className="text-xs text-slate-500">CPF: {selectedPatient.cpf}</p>
              </div>
              <div className="h-8 w-px bg-slate-700/50" />
              <div>
                <p className="text-xs text-slate-500">Exame</p>
                <p className="text-sm font-medium text-cyan-400">{selectedExam?.type}</p>
              </div>
              <div className="h-8 w-px bg-slate-700/50" />
              <div>
                <p className="text-xs text-slate-500">Data</p>
                <p className="text-sm font-medium text-white">
                  {new Date(selectedExam?.reportedAt || '').toLocaleDateString('pt-BR')}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Exam selector */}
          <select
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white text-sm backdrop-blur-sm focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500"
          >
            {mockExamResults.map(exam => (
              <option key={exam.id} value={exam.id}>
                {exam.type} - {new Date(exam.reportedAt).toLocaleDateString('pt-BR')}
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>

          <button
            onClick={() => setShowReport(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
          >
            <FileText size={16} />
            Gerar Laudo
          </button>
        </div>
      </div>

      {/* Main workspace */}
      <div className="absolute top-14 left-0 right-0 bottom-0 flex">
        {/* Left tools panel */}
        <div className="w-20 bg-slate-900/60 backdrop-blur-xl border-r border-slate-800/50 flex flex-col">
          <div className="flex-1 py-4 px-2 space-y-2">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  setActiveTool(tool.id);
                  if (tool.id === 'compare') setShowComparison(!showComparison);
                }}
                className={`group relative w-full flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200 ${
                  activeTool === tool.id
                    ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-400 shadow-lg shadow-cyan-500/10 border border-cyan-500/30'
                    : 'text-slate-500 hover:text-white hover:bg-slate-800/50'
                }`}
                title={`${tool.label} (${tool.shortcut})`}
              >
                <div className={`transition-transform duration-200 group-hover:scale-110 ${activeTool === tool.id ? 'scale-110' : ''}`}>
                  {tool.icon}
                </div>
                <span className="text-[10px] font-medium">{tool.label}</span>
                {activeTool === tool.id && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-gradient-to-b from-cyan-400 to-blue-500" />
                )}
              </button>
            ))}
          </div>

          {/* Tool settings */}
          <div className="p-2 space-y-3">
            <div className="p-2 rounded-xl bg-slate-800/50 backdrop-blur-sm">
              <label className="text-[10px] text-slate-500 flex items-center gap-1 mb-2">
                <ZoomIn size={10} />
                ZOOM
              </label>
              <input
                type="range"
                min="50"
                max="200"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full h-1 rounded-full appearance-none bg-slate-700 accent-cyan-500"
              />
              <span className="text-xs text-cyan-400 font-mono">{zoom}%</span>
            </div>

            <div className="p-2 rounded-xl bg-slate-800/50 backdrop-blur-sm">
              <label className="text-[10px] text-slate-500 flex items-center gap-1 mb-2">
                <Contrast size={10} />
                CONTRASTE
              </label>
              <input
                type="range"
                min="50"
                max="150"
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full h-1 rounded-full appearance-none bg-slate-700 accent-cyan-500"
              />
              <span className="text-xs text-cyan-400 font-mono">{contrast}%</span>
            </div>
          </div>
        </div>

        {/* 3D Viewer area */}
        <div className="flex-1 relative">
          {/* View mode tabs */}
          <div className="absolute top-4 left-4 z-10 flex gap-2">
            {(['3d', 'axial', 'coronal', 'sagittal'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  viewMode === mode
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'bg-slate-800/50 text-slate-400 hover:text-white border border-slate-700/50'
                }`}
              >
                {mode.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Main 3D viewer */}
          <div
            className={`w-full h-full flex items-center justify-center cursor-${isDragging ? 'grabbing' : 'grab'}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Animated background glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-3xl" />
              <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-indigo-500/5 blur-3xl" />
              <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-3xl" />
            </div>

            {/* 3D Model container */}
            <div
              className="relative transition-transform duration-75 ease-out"
              style={{
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom / 100})`,
                filter: `contrast(${contrast}%) brightness(${brightness}%)`
              }}
            >
              {/* Holographic ring */}
              <div className="absolute -inset-20 pointer-events-none">
                <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin-slow" />
                <div className="absolute inset-4 rounded-full border border-blue-500/10 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
              </div>

              {/* 3D anatomical visualization */}
              <div className="relative w-80 h-96">
                {/* Body outline - chest/torso */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Main body form */}
                  <div className="relative">
                    {/* Torso shape */}
                    <div className="w-64 h-80 relative">
                      {/* Outer glow */}
                      <div className="absolute inset-0 rounded-[40%] bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-transparent blur-xl" />

                      {/* Body outline */}
                      <div className="absolute inset-4 rounded-[35%] border-2 border-cyan-500/30 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm">
                        {/* Internal structures */}
                        <div className="absolute inset-4">
                          {/* Lungs */}
                          <div className="absolute top-8 left-4 right-4 h-28 flex justify-between">
                            {/* Left lung */}
                            <div className="w-20 h-full rounded-[40%] bg-gradient-to-br from-slate-600/50 to-slate-700/50 border border-slate-500/30 relative overflow-hidden">
                              <div className="absolute inset-2 rounded-[30%] border border-cyan-500/20" />
                              {/* Highlighted area */}
                              <div className="absolute top-6 right-4 w-6 h-6 rounded-full bg-gradient-to-br from-red-500/60 to-rose-600/60 animate-pulse">
                                <div className="absolute inset-0 rounded-full bg-red-500/50 animate-ping" />
                              </div>
                            </div>
                            {/* Right lung */}
                            <div className="w-20 h-full rounded-[40%] bg-gradient-to-br from-slate-600/50 to-slate-700/50 border border-slate-500/30 relative overflow-hidden">
                              <div className="absolute inset-2 rounded-[30%] border border-cyan-500/20" />
                              {/* Nodule marker */}
                              <div className="absolute top-8 left-5 w-5 h-5 rounded-full bg-gradient-to-br from-red-500/70 to-rose-600/70 animate-pulse shadow-lg shadow-red-500/50">
                                <div className="absolute inset-0 rounded-full bg-red-500/40 animate-ping" />
                              </div>
                            </div>
                          </div>

                          {/* Heart */}
                          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-14 h-16 bg-gradient-to-br from-indigo-500/30 to-purple-500/20 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] border border-indigo-400/30 backdrop-blur-sm">
                            <div className="absolute inset-2 rounded-[inherit] bg-gradient-to-br from-indigo-400/20 to-transparent" />
                            {/* Pulse animation */}
                            <div className="absolute inset-0 rounded-[inherit] bg-indigo-500/20 animate-pulse" />
                          </div>

                          {/* Ribcage lines */}
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div
                              key={i}
                              className="absolute left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"
                              style={{ top: `${40 + i * 20}%` }}
                            />
                          ))}

                          {/* Spine */}
                          <div className="absolute right-2 top-12 bottom-8 w-2 bg-gradient-to-b from-slate-500/30 via-slate-500/20 to-slate-500/30 rounded-full">
                            {Array.from({ length: 12 }).map((_, i) => (
                              <div
                                key={i}
                                className="absolute left-1/2 -translate-x-1/2 w-3 h-1.5 rounded-full bg-slate-500/40"
                                style={{ top: `${i * 8}%` }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Scan line animation */}
                      <div className="absolute inset-4 rounded-[35%] overflow-hidden pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent animate-scan-line" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hotspot markers */}
                {hotspots.map((hotspot, index) => (
                  <button
                    key={hotspot.id}
                    onClick={() => setSelectedMarker(selectedMarker === hotspot.id ? null : hotspot.id)}
                    className={`absolute group transition-all duration-300 ${selectedMarker === hotspot.id ? 'z-20' : 'z-10'}`}
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: 'translate(-50%, -50%)' }}
                  >
                    {/* Outer ring */}
                    <div className={`absolute -inset-4 rounded-full bg-gradient-to-br ${getSeverityColor(hotspot.severity)} opacity-20 animate-ping`} />
                    <div className={`absolute -inset-2 rounded-full border-2 border-current ${hotspot.severity === 'high' ? 'border-red-500' : hotspot.severity === 'medium' ? 'border-amber-500' : 'border-cyan-500'}`} />

                    {/* Center dot */}
                    <div className={`relative w-4 h-4 rounded-full bg-gradient-to-br ${getSeverityColor(hotspot.severity)} shadow-lg ${hotspot.severity === 'high' ? 'shadow-red-500/50' : 'shadow-cyan-500/50'}`}>
                      <div className="absolute inset-0 rounded-full bg-white/50 animate-pulse" />
                    </div>

                    {/* Info tooltip */}
                    {selectedMarker === hotspot.id && (
                      <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 w-48 p-3 rounded-xl bg-slate-800/95 backdrop-blur-xl border border-slate-700/50 shadow-xl animate-scale-in z-30">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${getSeverityColor(hotspot.severity)} absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2`} />
                        <p className="text-sm font-medium text-white mb-1">{hotspot.label}</p>
                        <p className="text-xs text-slate-400">{hotspot.finding}</p>
                        <div className="mt-2 flex gap-2">
                          <button className="px-2 py-1 rounded text-[10px] bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30">Detalhes</button>
                          <button className="px-2 py-1 rounded text-[10px] bg-slate-700/50 text-slate-300 hover:bg-slate-700">Marcar</button>
                        </div>
                      </div>
                    )}
                  </button>
                ))}

                {/* Measurement lines */}
                {measurements.filter(m => m.end).map((m, i) => (
                  <svg key={i} className="absolute inset-0 pointer-events-none" style={{ width: '100%', height: '100%' }}>
                    <line
                      x1={`${m.start.x}%`}
                      y1={`${m.start.y}%`}
                      x2={`${m.end!.x}%`}
                      y2={`${m.end!.y}%`}
                      stroke="cyan"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                    <circle cx={`${m.start.x}%`} cy={`${m.start.y}%`} r="4" fill="cyan" />
                    <circle cx={`${m.end!.x}%`} cy={`${m.end!.y}%`} r="4" fill="cyan" />
                    <text
                      x={`${(m.start.x + m.end.x) / 2}%`}
                      y={`${(m.start.y + m.end.y) / 2 - 5}%`}
                      className="fill-cyan-400 text-xs font-mono"
                    >
                      {Math.sqrt(Math.pow(m.end.x - m.start.x, 2) + Math.pow(m.end.y - m.start.y, 2)).toFixed(1)}mm
                    </text>
                  </svg>
                ))}

                {/* Annotation markers */}
                {annotations.map((annotation, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{ left: `${annotation.x}%`, top: `${annotation.y}%`, transform: 'translate(-50%, -50%)' }}
                  >
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                      <PenTool size={10} className="text-white" />
                    </div>
                    <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-slate-800/90 text-xs text-white whitespace-nowrap">
                      {annotation.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-cyan-500/50" />
              <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-cyan-500/50" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-cyan-500/50" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-cyan-500/50" />
            </div>
          </div>

          {/* Slice navigator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-xl">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-2 rounded-lg transition-all ${isPlaying ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentSlice(Math.max(1, currentSlice - 1))}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex flex-col items-center">
                <div className="w-48 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-75"
                    style={{ width: `${(currentSlice / totalSlices) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-cyan-400 font-mono mt-1">{currentSlice} / {totalSlices}</span>
              </div>

              <button
                onClick={() => setCurrentSlice(Math.min(totalSlices, currentSlice + 1))}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 pl-3 border-l border-slate-700">
              <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50">
                <Layers size={16} />
              </button>
              <button
                onClick={() => {
                  setRotation({ x: -15, y: 25 });
                  setZoom(100);
                  setContrast(100);
                }}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50"
              >
                <Focus size={16} />
              </button>
            </div>
          </div>

          {/* Rotation indicator */}
          <div className="absolute top-4 right-4 p-3 rounded-xl bg-slate-900/60 backdrop-blur-sm border border-slate-700/50">
            <div className="flex items-center gap-3 text-xs">
              <span className="text-slate-500">X:</span>
              <span className="text-cyan-400 font-mono">{rotation.x.toFixed(1)}°</span>
              <span className="text-slate-500">Y:</span>
              <span className="text-cyan-400 font-mono">{rotation.y.toFixed(1)}°</span>
            </div>
          </div>
        </div>

        {/* Right panel - AI Analysis */}
        <div className="w-80 bg-slate-900/60 backdrop-blur-xl border-l border-slate-800/50 flex flex-col">
          {/* AI Header */}
          <div className="p-4 border-b border-slate-800/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <Brain size={22} className="text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 border-2 border-slate-900 flex items-center justify-center">
                    <span className="text-[8px]">AI</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">MedAI Assistant</h3>
                  <p className="text-xs text-cyan-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Analisando..
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAIChat(!showAIChat)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50"
              >
                <MessageCircle size={18} />
              </button>
            </div>

            {/* Disclaimer */}
            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <p className="text-[11px] text-amber-400 flex items-start gap-2">
                <AlertTriangle size={12} className="flex-shrink-0 mt-0.5" />
                Análise auxiliar. Decisão clínica do profissional habilitado.
              </p>
            </div>
          </div>

          {/* AI Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Confidence score */}
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">Confiança da Análise</span>
                <span className="text-lg font-bold text-cyan-400">94%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-[94%] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
              </div>
            </div>

            {/* Summary */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <h4 className="text-sm font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                <Zap size={14} />
                Resumo Clínico
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedExam?.aiAnalysis.summary}
              </p>
            </div>

            {/* Findings */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Eye size={14} className="text-cyan-500" />
                Achados Identificados
              </h4>
              <div className="space-y-2">
                {selectedExam?.aiAnalysis.findings.map((finding, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors cursor-pointer group"
                  >
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-white">
                      {index + 1}
                    </div>
                    <p className="text-sm text-slate-300 group-hover:text-white transition-colors">{finding}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-red-500/10 to-rose-500/10 border border-red-500/30">
              <h4 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
                <AlertTriangle size={14} />
                Alertas Críticos
              </h4>
              <ul className="space-y-2">
                {selectedExam?.aiAnalysis.alerts.map((alert, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-red-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                    {alert}
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggestions */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <h4 className="text-sm font-semibold text-purple-400 mb-3 flex items-center gap-2">
                <Brain size={14} />
                Sugestões Clínicas
              </h4>
              <ul className="space-y-2">
                {selectedExam?.aiAnalysis.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-slate-400">
                    <Check size={12} className="text-purple-500 mt-0.5 flex-shrink-0" />
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>

            {/* Notes */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <h4 className="text-sm font-semibold text-white mb-2">Anotações</h4>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Adicione observações clínicas..."
                rows={4}
                className="w-full px-3 py-2 rounded-lg bg-slate-700/50 border border-slate-600/50 text-white text-sm placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 resize-none"
              />
            </div>
          </div>

          {/* AI Chat input */}
          {showAIChat && (
            <div className="p-4 border-t border-slate-800/50">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  placeholder="Pergunte à IA..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white text-sm placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-500/50"
                />
                <button className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25">
                  <Send size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="p-4 border-t border-slate-800/50">
            <div className="flex gap-2">
              <button
                onClick={() => setShowReport(true)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all"
              >
                <FileText size={16} />
                Gerar Laudo
              </button>
              <button className="p-2.5 rounded-xl bg-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-600/50 transition-all">
                <Download size={18} />
              </button>
              <button className="p-2.5 rounded-xl bg-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-600/50 transition-all">
                <Save size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline drawer */}
      <div className="absolute bottom-0 left-20 right-80 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800/50 p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-white flex items-center gap-2">
            <Clock size={16} className="text-cyan-500" />
            Histórico de Exames
          </h4>
          <div className="flex items-center gap-2">
            <button className="text-xs text-cyan-500 hover:text-cyan-400">Ver todos</button>
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {mockExamResults.map((exam, index) => {
            const isSelected = selectedExamId === exam.id;
            const hasAI = exam.aiAnalysis.alerts.length > 0;
            return (
              <button
                key={exam.id}
                onClick={() => setSelectedExamId(exam.id)}
                className={`relative flex-shrink-0 p-3 rounded-xl transition-all ${
                  isSelected
                    ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-700/50'
                } border`}
              >
                {hasAI && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 border-2 border-slate-900" />
                )}
                <div className={`w-24 h-18 rounded-lg mb-2 overflow-hidden relative ${
                  isSelected ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20' : 'bg-slate-700'
                }`}>
                  {/* Thumbnail placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Box size={28} className={isSelected ? 'text-cyan-400' : 'text-slate-500'} />
                  </div>
                  {/* Scan animation on selected */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-scan-line" />
                  )}
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500">
                    {new Date(exam.reportedAt).toLocaleDateString('pt-BR')}
                  </p>
                  <p className={`text-xs font-medium ${isSelected ? 'text-cyan-400' : 'text-white'}`}>
                    {exam.type}
                  </p>
                </div>
                {isSelected && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 rounded-r-full bg-gradient-to-b from-cyan-400 to-blue-500" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison mode overlay */}
      {showComparison && (
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center z-50 animate-fade-in">
          <div className="w-full max-w-6xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                <GitCompare size={24} className="text-cyan-500" />
                Comparação de Exames
              </h3>
              <button
                onClick={() => setShowComparison(false)}
                className="p-2 rounded-lg bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Current exam */}
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="px-3 py-1 rounded-lg bg-cyan-500/20 text-cyan-400 text-sm font-medium">
                    Atual
                  </div>
                  <span className="text-white font-medium">{selectedExam?.type}</span>
                </div>
                <div className="aspect-square rounded-xl bg-slate-800 flex items-center justify-center">
                  <div className="text-center">
                    <Box size={48} className="text-cyan-500 mx-auto mb-4" />
                    <p className="text-slate-400">{new Date(selectedExam?.reportedAt || '').toLocaleDateString('pt-BR')}</p>
                  </div>
                </div>
              </div>

              {/* Previous exam */}
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-400 text-sm font-medium">
                    Anterior
                  </div>
                  <span className="text-white font-medium">{mockExamResults[1]?.type}</span>
                </div>
                <div className="aspect-square rounded-xl bg-slate-800 flex items-center justify-center">
                  <div className="text-center">
                    <Box size={48} className="text-slate-500 mx-auto mb-4" />
                    <p className="text-slate-500">{new Date(mockExamResults[1]?.reportedAt || '').toLocaleDateString('pt-BR')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AI comparison summary */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
              <div className="flex items-start gap-3">
                <Brain size={20} className="text-cyan-500 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Análise Comparativa</h4>
                  <p className="text-sm text-slate-400">
                    Não foram detectadas alterações significativas entre os exames. Nódulo pulmonar mantém dimensões estáveis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Report modal */}
      {showReport && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center z-50 animate-fade-in p-6">
          <div className="w-full max-w-3xl bg-slate-900/90 border border-slate-700/50 rounded-2xl shadow-2xl overflow-hidden">
            {/* Modal header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <FileText size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Gerar Laudo Médico</h3>
                  <p className="text-xs text-slate-500">Baseado na análise 3D e achados da IA</p>
                </div>
              </div>
              <button
                onClick={() => setShowReport(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              {/* Patient info */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                  <FileText size={24} className="text-cyan-500" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white">{selectedPatient?.name}</p>
                  <p className="text-sm text-slate-500">Exame: {selectedExam?.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-400">CPF: {selectedPatient?.cpf}</p>
                  <p className="text-xs text-slate-500">{new Date().toLocaleDateString('pt-BR')}</p>
                </div>
              </div>

              {/* Report sections */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Indicação Clínica</label>
                  <textarea
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white text-sm focus:ring-2 focus:ring-cyan-500/50"
                    placeholder="Motivo do exame..."
                    defaultValue="Avaliação de nódulo pulmonar previamente identificado."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Técnica</label>
                  <textarea
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white text-sm focus:ring-2 focus:ring-cyan-500/50"
                    defaultValue="Tomografia computadorizada de tórax com contraste intravenoso. Cortes axiais com 1mm de espessura, reconstruções multiplanares."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Achados</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white text-sm focus:ring-2 focus:ring-cyan-500/50"
                    defaultValue={selectedExam?.aiAnalysis.findings.join('\n')}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Conclusão</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white text-sm focus:ring-2 focus:ring-cyan-500/50"
                    defaultValue={selectedExam?.aiAnalysis.summary}
                  />
                </div>
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex items-center justify-between p-6 border-t border-slate-700/50 bg-slate-800/30">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Shield size={14} className="text-cyan-500" />
                LGPD: Documento criptografado
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowReport(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-700/50 text-slate-300 hover:bg-slate-700 text-sm font-medium"
                >
                  Cancelar
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium shadow-lg shadow-cyan-500/25">
                  <FileText size={16} />
                  Emitir Laudo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom animations */}
      <style>{`
        @keyframes scan-line {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scan-line {
          animation: scan-line 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Exams3DPage;
