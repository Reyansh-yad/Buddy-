'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Brain,
  MessageCircle,
  BookOpen,
  Box,
  TrendingUp,
  Clock,
  Zap,
  ArrowRight,
  Star,
  Target,
  Flame,
} from 'lucide-react';

const QUICK_ACTIONS = [
  { href: '/chat', icon: MessageCircle, label: 'Ask AI Buddy', desc: 'Start a learning chat', color: 'from-blue-500 to-cyan-500' },
  { href: '/notes', icon: BookOpen, label: 'Open Notes', desc: 'Write & enhance notes', color: 'from-purple-500 to-pink-500' },
  { href: '/visualize', icon: Box, label: '3D Visualize', desc: 'See concepts in 3D', color: 'from-emerald-500 to-teal-500' },
];

const TOPICS_EXPLORED = [
  { topic: 'Quantum Physics', progress: 75, tag: 'Science' },
  { topic: 'Machine Learning', progress: 60, tag: 'Technology' },
  { topic: 'DNA & Genetics', progress: 45, tag: 'Biology' },
  { topic: 'Solar System', progress: 90, tag: 'Astronomy' },
];

const RECENT_ACTIVITY = [
  { action: 'Chatted about Neural Networks', time: '2h ago', icon: '🤖' },
  { action: 'Created note: Quantum Basics', time: '5h ago', icon: '📝' },
  { action: 'Explored DNA Helix in 3D', time: '1d ago', icon: '🧬' },
  { action: 'Got AI explanation of Black Holes', time: '2d ago', icon: '🌌' },
];

const LEARNING_TIPS = [
  { tip: 'Visual learning boosts retention by up to 65%', icon: '👁️' },
  { tip: 'Teaching others is the fastest way to master a topic', icon: '🎓' },
  { tip: 'Spaced repetition beats cramming every time', icon: '🔄' },
  { tip: 'Connecting new concepts to what you know speeds learning', icon: '🔗' },
];

export default function DashboardPage() {
  const [tip] = useState(() => LEARNING_TIPS[Math.floor(Math.random() * LEARNING_TIPS.length)]);

  return (
    <div className="min-h-screen bg-dark-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Welcome back, Learner! 👋</h1>
              <p className="text-gray-500 text-sm">Keep up the momentum — you&apos;re on a roll!</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Topics Explored', value: '12', icon: Target, color: 'text-blue-400', bg: 'bg-blue-400/10' },
            { label: 'Notes Created', value: '8', icon: BookOpen, color: 'text-purple-400', bg: 'bg-purple-400/10' },
            { label: 'AI Chats', value: '34', icon: MessageCircle, color: 'text-green-400', bg: 'bg-green-400/10' },
            { label: 'Day Streak', value: '7 🔥', icon: Flame, color: 'text-orange-400', bg: 'bg-orange-400/10' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass rounded-2xl p-5 border border-white/5">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Quick Actions + Daily Tip */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Quick Actions
              </h2>
              <div className="space-y-3">
                {QUICK_ACTIONS.map(({ href, icon: Icon, label, desc, color }) => (
                  <Link key={href} href={href}>
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm text-white">{label}</div>
                        <div className="text-xs text-gray-500">{desc}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Daily Tip */}
            <div className="glass rounded-2xl p-5 border border-yellow-500/20 bg-yellow-400/5">
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">Daily Learning Tip</span>
              </div>
              <p className="text-white text-sm leading-relaxed">
                {tip.icon} {tip.tip}
              </p>
            </div>
          </div>

          {/* Middle: Topic Progress */}
          <div className="glass rounded-2xl p-5 border border-white/5">
            <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              Topics in Progress
            </h2>
            <div className="space-y-5">
              {TOPICS_EXPLORED.map(({ topic, progress, tag }) => (
                <div key={topic}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="text-sm font-medium text-white">{topic}</div>
                      <div className="text-xs text-gray-500">{tag}</div>
                    </div>
                    <div className="text-sm font-bold text-blue-400">{progress}%</div>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="progress-bar h-full rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Link href="/visualize" className="block mt-6">
              <div className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-xl text-blue-400 text-sm font-medium transition-all">
                <Box className="w-4 h-4" />
                Explore More Topics
              </div>
            </Link>
          </div>

          {/* Right: Recent Activity */}
          <div className="glass rounded-2xl p-5 border border-white/5">
            <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              Recent Activity
            </h2>
            <div className="space-y-4">
              {RECENT_ACTIVITY.map(({ action, time, icon }) => (
                <div key={action} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-base flex-shrink-0">
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-300 leading-snug">{action}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Motivational CTA */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/20">
              <p className="text-sm text-white font-medium mb-1">🚀 Ready to learn something new?</p>
              <p className="text-xs text-gray-400 mb-3">Your AI buddy is waiting to help you grow</p>
              <Link href="/chat">
                <div className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors">
                  Start a chat <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
