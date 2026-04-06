'use client';

import { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  Sparkles,
  BookOpen,
  AlignLeft,
  List,
  HelpCircle,
  Save,
  Loader2,
  FileText,
  Clock,
} from 'lucide-react';

const AI_ACTIONS = [
  { key: 'enhance', label: 'Enhance', icon: Sparkles, desc: 'Improve & expand notes', color: 'text-blue-400' },
  { key: 'simplify', label: 'Simplify', icon: AlignLeft, desc: 'Plain language', color: 'text-green-400' },
  { key: 'summarize', label: 'Summarize', icon: List, desc: 'Key bullet points', color: 'text-purple-400' },
  { key: 'questions', label: 'Quiz Me', icon: HelpCircle, desc: 'Study questions', color: 'text-orange-400' },
];

const SAMPLE_NOTES = [
  {
    id: '1',
    title: 'Quantum Physics Basics',
    content:
      "Quantum physics deals with matter and energy at the smallest scales. Particles can exist in multiple states at once (superposition). Observation collapses the wave function. Particles can be 'entangled' - affecting each other instantly across distances.",
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    tag: 'Physics',
  },
  {
    id: '2',
    title: 'Machine Learning Notes',
    content:
      'ML is a subset of AI. Types: supervised (labeled data), unsupervised (patterns), reinforcement (rewards). Key algorithms: neural networks, decision trees, SVMs. Training vs inference phases.',
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
    tag: 'Technology',
  },
];

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function NotesPage() {
  const [notes, setNotes] = useState(SAMPLE_NOTES);
  const [activeNote, setActiveNote] = useState(SAMPLE_NOTES[0]);
  const [editContent, setEditContent] = useState(SAMPLE_NOTES[0].content);
  const [editTitle, setEditTitle] = useState(SAMPLE_NOTES[0].title);
  const [aiResult, setAiResult] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [activeAction, setActiveAction] = useState(null);
  const [saved, setSaved] = useState(false);

  const selectNote = (note) => {
    setActiveNote(note);
    setEditContent(note.content);
    setEditTitle(note.title);
    setAiResult('');
    setActiveAction(null);
  };

  const createNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'New Note',
      content: '',
      updatedAt: new Date().toISOString(),
      tag: 'General',
    };
    setNotes([newNote, ...notes]);
    selectNote(newNote);
  };

  const deleteNote = (id) => {
    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);
    if (activeNote?.id === id) {
      if (remaining.length > 0) {
        selectNote(remaining[0]);
      } else {
        setActiveNote(null);
        setEditContent('');
        setEditTitle('');
      }
    }
  };

  const saveNote = () => {
    const updated = notes.map((n) =>
      n.id === activeNote.id
        ? { ...n, title: editTitle, content: editContent, updatedAt: new Date().toISOString() }
        : n,
    );
    setNotes(updated);
    setActiveNote({ ...activeNote, title: editTitle, content: editContent });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const runAI = async (action) => {
    if (!editContent.trim()) {
      setAiResult('Please write some notes first, then I can help you!');
      return;
    }
    setAiLoading(true);
    setActiveAction(action);
    setAiResult('');

    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: editContent, action }),
      });
      const data = await res.json();
      setAiResult(data.result || data.error || 'Something went wrong');
    } catch {
      setAiResult('❌ Failed to process notes. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const applyAiResult = () => {
    if (aiResult) {
      setEditContent(aiResult);
      setAiResult('');
      setActiveAction(null);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-4" style={{ height: 'calc(100vh - 4rem)' }}>
        {/* Sidebar: Note List */}
        <div className="w-72 flex-shrink-0 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Smart Notes</h2>
            <button
              onClick={createNote}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-white text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              New
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2">
            {notes.length === 0 && (
              <div className="text-center py-12 text-gray-600">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">No notes yet</p>
              </div>
            )}
            {notes.map((note) => (
              <div
                key={note.id}
                onClick={() => selectNote(note)}
                className={`note-card p-4 rounded-xl cursor-pointer border transition-all ${
                  activeNote?.id === note.id
                    ? 'glass border-blue-500/40 bg-blue-600/10'
                    : 'glass border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-white truncate">{note.title || 'Untitled'}</h3>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-2">{note.content || 'Empty note'}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 bg-blue-600/20 text-blue-400 rounded-full">
                        {note.tag}
                      </span>
                      <span className="text-xs text-gray-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {timeAgo(note.updatedAt)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNote(note.id);
                    }}
                    className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-400/10 transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Editor */}
        {activeNote ? (
          <div className="flex-1 flex flex-col gap-3 min-w-0">
            {/* Title + Save */}
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="flex-1 text-xl font-semibold bg-transparent text-white focus:outline-none border-b border-white/5 pb-2 focus:border-blue-500/50 transition-colors"
                placeholder="Note title…"
              />
              <button
                onClick={saveNote}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  saved
                    ? 'bg-green-600/20 text-green-400 border border-green-500/30'
                    : 'bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30'
                }`}
              >
                <Save className="w-4 h-4" />
                {saved ? 'Saved!' : 'Save'}
              </button>
            </div>

            {/* AI Action Buttons */}
            <div className="flex flex-wrap gap-2">
              {AI_ACTIONS.map(({ key, label, icon: Icon, desc, color }) => (
                <button
                  key={key}
                  onClick={() => runAI(key)}
                  disabled={aiLoading}
                  className={`flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm border transition-all hover:scale-105 ${
                    activeAction === key && aiLoading
                      ? 'border-blue-500/40 bg-blue-600/10'
                      : 'border-white/5 hover:border-white/20'
                  }`}
                >
                  {aiLoading && activeAction === key ? (
                    <Loader2 className={`w-4 h-4 animate-spin ${color}`} />
                  ) : (
                    <Icon className={`w-4 h-4 ${color}`} />
                  )}
                  <span className="text-white">{label}</span>
                  <span className="text-gray-500 text-xs hidden sm:inline">{desc}</span>
                </button>
              ))}
            </div>

            {/* Content area */}
            <div className="flex-1 flex gap-3 min-h-0">
              {/* Editor */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-gray-500" />
                  <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Your Notes</span>
                </div>
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="flex-1 glass rounded-xl p-4 text-gray-200 text-sm focus:outline-none focus:border-blue-500/30 border border-white/5 resize-none leading-relaxed placeholder-gray-700"
                  placeholder="Start writing your notes here…&#10;&#10;Try writing about any topic and then use the AI buttons above to:&#10;✨ Enhance — make them better&#10;📝 Simplify — plain language&#10;📋 Summarize — key points&#10;❓ Quiz Me — study questions"
                />
              </div>

              {/* AI Result Panel */}
              {(aiResult || aiLoading) && (
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <span className="text-xs text-purple-400 font-medium uppercase tracking-wider">
                        AI {AI_ACTIONS.find((a) => a.key === activeAction)?.label}
                      </span>
                    </div>
                    {aiResult && (
                      <button
                        onClick={applyAiResult}
                        className="text-xs px-3 py-1 bg-purple-600/20 text-purple-400 border border-purple-500/30 rounded-lg hover:bg-purple-600/30 transition-colors"
                      >
                        Apply →
                      </button>
                    )}
                  </div>
                  <div className="flex-1 glass rounded-xl p-4 border border-purple-500/20 overflow-y-auto">
                    {aiLoading ? (
                      <div className="flex items-center gap-3 text-gray-400">
                        <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                        <span className="text-sm">AI is processing your notes…</span>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{aiResult}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FileText className="w-16 h-16 mx-auto mb-4 text-gray-700" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No Note Selected</h3>
              <p className="text-gray-700 mb-4">Select a note or create a new one to get started</p>
              <button
                onClick={createNote}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-medium transition-colors mx-auto"
              >
                <Plus className="w-5 h-5" />
                Create Note
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
