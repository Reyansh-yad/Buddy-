'use client';

import Link from 'next/link';
import { Brain, MessageCircle, BookOpen, Box, Zap, Star, ArrowRight, Sparkles } from 'lucide-react';

const features = [
  {
    icon: MessageCircle,
    title: 'AI Chat Buddy',
    description: 'Chat with your AI tutor as a teacher or friend. Ask anything, get clear explanations in simple terms.',
    color: 'from-blue-500 to-cyan-500',
    href: '/chat',
  },
  {
    icon: BookOpen,
    title: 'Smart Notes',
    description: 'Create notes and let AI enhance, simplify, and expand them into structured learning material.',
    color: 'from-purple-500 to-pink-500',
    href: '/notes',
  },
  {
    icon: Box,
    title: '3D Visual Learning',
    description: 'Understand complex concepts through interactive 3D models and animations that make learning click.',
    color: 'from-emerald-500 to-teal-500',
    href: '/visualize',
  },
  {
    icon: Zap,
    title: 'Instant Explanations',
    description: 'Paste any complex paragraph and watch AI break it down into simple, digestible visual formats.',
    color: 'from-orange-500 to-amber-500',
    href: '/notes',
  },
];

const stats = [
  { label: 'AI-Powered Topics', value: '500+' },
  { label: 'Visual Models', value: '50+' },
  { label: 'Learning Formats', value: '10+' },
  { label: 'Concepts Simplified', value: '∞' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-dark-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Background glow orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/30 text-blue-400 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            AI-Powered Learning Platform
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Learn Smarter with{' '}
            <span className="gradient-text">AI Buddy</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Boost your growth through AI-powered chat, 3D visual learning, and smart notes. 
            Complex topics explained simply — the way your brain loves to learn.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/chat"
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-semibold text-lg hover:opacity-90 transition-all glow-blue hover:scale-105"
            >
              <Brain className="w-5 h-5" />
              Start Learning
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/visualize"
              className="flex items-center gap-2 px-8 py-4 glass border border-white/10 rounded-xl text-white font-semibold text-lg hover:border-blue-500/50 transition-all hover:scale-105"
            >
              <Box className="w-5 h-5" />
              Explore 3D Visuals
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to{' '}
              <span className="gradient-text">Level Up</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Four powerful learning tools, all in one platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <Link key={feat.title} href={feat.href}>
                  <div className="glass rounded-2xl p-6 h-full note-card cursor-pointer group">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-white mb-2 text-lg">{feat.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{feat.description}</p>
                    <div className="mt-4 flex items-center gap-1 text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How <span className="gradient-text">Buddy AI</span> Works
          </h2>
          <p className="text-gray-400 mb-14 text-lg">Three simple steps to smarter learning</p>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Choose Your Topic',
                desc: 'Type a topic or question — as simple or complex as you like.',
                icon: '🎯',
              },
              {
                step: '02',
                title: 'AI Explains Simply',
                desc: 'Your AI buddy breaks it down with examples, analogies, and visuals.',
                icon: '🤖',
              },
              {
                step: '03',
                title: 'See It in 3D',
                desc: 'Interact with 3D visualizations that make concepts stick in memory.',
                icon: '🎮',
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="glass rounded-2xl p-8 text-center group hover:border-blue-500/30 transition-colors">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className="text-blue-400 text-xs font-bold mb-2 tracking-widest">STEP {item.step}</div>
                  <h3 className="font-semibold text-white text-lg mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105"
            >
              <Star className="w-5 h-5" />
              Go to Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-white/5">
        <p className="text-gray-600 text-sm">
          © 2024 Buddy AI Learning — Built to make you unstoppable 🚀
        </p>
      </footer>
    </div>
  );
}
