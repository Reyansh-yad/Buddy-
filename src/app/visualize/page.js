'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Box, Loader2, Sparkles, ChevronDown, RotateCcw } from 'lucide-react';

// Dynamic import to avoid SSR issues with Three.js
const Scene3D = dynamic(() => import('@/components/Scene3D'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <Loader2 className="w-10 h-10 animate-spin text-blue-400 mx-auto mb-3" />
        <p className="text-gray-500 text-sm">Loading 3D environment…</p>
      </div>
    </div>
  ),
});

const VISUAL_TOPICS = [
  {
    id: 'atom',
    label: 'Atom Structure',
    desc: 'Nucleus with orbiting electrons',
    icon: '⚛️',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'solar',
    label: 'Solar System',
    desc: 'Planets orbiting the sun',
    icon: '🌌',
    color: 'from-orange-500 to-yellow-500',
  },
  {
    id: 'dna',
    label: 'DNA Helix',
    desc: 'Double helix structure',
    icon: '🧬',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'network',
    label: 'Neural Network',
    desc: 'AI nodes & connections',
    icon: '🧠',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'wave',
    label: 'Sound Wave',
    desc: 'Wave propagation',
    icon: '🎵',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'crystal',
    label: 'Crystal Lattice',
    desc: '3D molecular structure',
    icon: '💎',
    color: 'from-sky-500 to-indigo-500',
  },
];

const TOPIC_INFO = {
  atom: {
    title: 'Atomic Structure',
    points: [
      '⚛️ Atoms are the building blocks of all matter',
      '🔴 The nucleus contains protons (+) and neutrons (neutral)',
      '🔵 Electrons orbit the nucleus in energy shells',
      '📐 Atoms are 99.99% empty space!',
      '⚡ Electrons can jump between energy levels by absorbing/releasing photons',
    ],
  },
  solar: {
    title: 'Solar System',
    points: [
      '☀️ The Sun contains 99.8% of the solar system\'s mass',
      '🌍 Earth is the 3rd planet — perfectly placed in the habitable zone',
      '🪐 Jupiter is so large it could fit all other planets inside it',
      '🌑 Gravity from the Sun keeps all planets in orbit',
      '⏱️ Neptune takes 165 Earth years to orbit the Sun once',
    ],
  },
  dna: {
    title: 'DNA Double Helix',
    points: [
      '🧬 DNA stands for Deoxyribonucleic Acid',
      '🔗 Two strands twist together in a double helix shape',
      '🔤 Built from 4 base pairs: A-T and G-C',
      '📏 If uncoiled, your DNA would stretch to the sun and back 600 times',
      '💡 DNA is the instruction manual for building and running all living things',
    ],
  },
  network: {
    title: 'Neural Network',
    points: [
      '🧠 Inspired by how biological neurons work in the brain',
      '📊 Data flows from input layer → hidden layers → output',
      '⚖️ Each connection has a "weight" that gets tuned during training',
      '🔥 Activation functions decide which neurons "fire"',
      '🎯 Networks learn by minimizing prediction errors over thousands of examples',
    ],
  },
  wave: {
    title: 'Sound Waves',
    points: [
      '〰️ Sound is a compression wave — molecules push against each other',
      '📡 Sound travels at ~343 m/s in air (1,125 feet per second)',
      '🎵 Frequency determines pitch; amplitude determines loudness',
      '🔕 Sound cannot travel in a vacuum — there are no molecules to vibrate',
      '🦇 Bats use ultrasound (too high for humans) to navigate in the dark',
    ],
  },
  crystal: {
    title: 'Crystal Lattice',
    points: [
      '💎 Crystals form when atoms arrange in repeating 3D patterns',
      '🔷 The repeating unit is called a "unit cell"',
      '⚡ Salt (NaCl) forms a cubic lattice of sodium and chloride ions',
      '💻 Silicon crystal lattices are the foundation of all computer chips',
      '🌡️ Crystal structure determines properties like strength and conductivity',
    ],
  },
};

export default function VisualizePage() {
  const [selectedTopic, setSelectedTopic] = useState('atom');
  const [explainText, setExplainText] = useState('');
  const [explanation, setExplanation] = useState('');
  const [explainLoading, setExplainLoading] = useState(false);
  const [format, setFormat] = useState('visual');

  const info = TOPIC_INFO[selectedTopic];

  const runExplain = async () => {
    if (!explainText.trim()) return;
    setExplainLoading(true);
    setExplanation('');
    try {
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: explainText, format }),
      });
      const data = await res.json();
      setExplanation(data.explanation || data.error);
    } catch {
      setExplanation('❌ Failed to get explanation. Please try again.');
    } finally {
      setExplainLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold gradient-text">3D Visual Learning</h1>
          <p className="text-gray-500 text-sm mt-1">
            Interact with 3D models to understand complex concepts intuitively
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Topic Selector */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Choose a Topic</h2>
            {VISUAL_TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic.id)}
                className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                  selectedTopic === topic.id
                    ? 'glass border-blue-500/40 bg-blue-600/10'
                    : 'glass border-white/5 hover:border-white/15'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-lg flex-shrink-0`}
                >
                  {topic.icon}
                </div>
                <div>
                  <div className="font-medium text-sm text-white">{topic.label}</div>
                  <div className="text-xs text-gray-500">{topic.desc}</div>
                </div>
              </button>
            ))}

            {/* Info panel */}
            {info && (
              <div className="glass rounded-xl p-4 border border-purple-500/20">
                <h3 className="font-semibold text-purple-300 mb-3 text-sm">{info.title}</h3>
                <ul className="space-y-2">
                  {info.points.map((point, i) => (
                    <li key={i} className="text-xs text-gray-400 leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* 3D Scene */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass rounded-2xl border border-white/5 overflow-hidden" style={{ height: '420px' }}>
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Box className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-medium text-white">
                    {VISUAL_TOPICS.find((t) => t.id === selectedTopic)?.label}
                  </span>
                  <span className="text-xs text-gray-500">— drag to rotate · scroll to zoom</span>
                </div>
                <button
                  onClick={() => setSelectedTopic(selectedTopic)}
                  className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors"
                  title="Reset view"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
              <div style={{ height: 'calc(100% - 49px)' }}>
                <Scene3D topic={selectedTopic} />
              </div>
            </div>

            {/* AI Explain section */}
            <div className="glass rounded-2xl border border-white/5 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <h2 className="font-semibold text-white">AI Explainer</h2>
                <span className="text-xs text-gray-500">— paste any complex topic to understand it simply</span>
              </div>

              <div className="flex gap-2 mb-3">
                {[
                  { key: 'simple', label: '🎯 Simple' },
                  { key: 'visual', label: '👁️ Visual' },
                  { key: 'bullet', label: '📋 Bullet' },
                  { key: 'detailed', label: '📚 Detailed' },
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFormat(f.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      format === f.key
                        ? 'bg-blue-600/30 text-blue-400 border border-blue-500/40'
                        : 'glass border border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={explainText}
                  onChange={(e) => setExplainText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && runExplain()}
                  placeholder="e.g. How does photosynthesis work? What is the Higgs boson?"
                  className="flex-1 glass rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/40 border border-white/5 text-sm"
                />
                <button
                  onClick={runExplain}
                  disabled={explainLoading || !explainText.trim()}
                  className="px-5 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl text-white font-medium text-sm disabled:opacity-50 hover:opacity-90 transition-all flex items-center gap-2"
                >
                  {explainLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  Explain
                </button>
              </div>

              {explanation && (
                <div className="mt-4 glass rounded-xl p-4 border border-yellow-500/20 max-h-48 overflow-y-auto">
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
