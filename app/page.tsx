'use client'

import { useState } from 'react'
import { AgentCard } from './components/AgentCard'
import { TrendResults } from './components/TrendResults'

export default function Home() {
  const [analyzing, setAnalyzing] = useState(false)
  const [results, setResults] = useState<any>(null)
  const [activeAgent, setActiveAgent] = useState<string | null>(null)

  const agents = [
    {
      id: 'trending-agent',
      name: 'Trending Content Agent',
      description: 'Analyzes currently trending videos across different categories',
      icon: '🔥',
      color: 'from-red-500 to-orange-500'
    },
    {
      id: 'viral-predictor',
      name: 'Viral Predictor Agent',
      description: 'Predicts potential viral content based on engagement patterns',
      icon: '🚀',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'niche-analyzer',
      name: 'Niche Discovery Agent',
      description: 'Identifies emerging niches and underserved content areas',
      icon: '🎯',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'hashtag-agent',
      name: 'Hashtag Trend Agent',
      description: 'Tracks popular hashtags and keywords across YouTube',
      icon: '#️⃣',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'timing-agent',
      name: 'Optimal Timing Agent',
      description: 'Analyzes best posting times and content patterns',
      icon: '⏰',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      id: 'competitor-agent',
      name: 'Competitor Analysis Agent',
      description: 'Monitors competitor strategies and performance metrics',
      icon: '📊',
      color: 'from-indigo-500 to-violet-500'
    }
  ]

  const runAgent = async (agentId: string) => {
    setAnalyzing(true)
    setActiveAgent(agentId)
    setResults(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId })
      })

      const data = await response.json()
      setResults(data)
    } catch (error) {
      console.error('Error running agent:', error)
      setResults({ error: 'Failed to analyze trends' })
    } finally {
      setAnalyzing(false)
      setActiveAgent(null)
    }
  }

  const runAllAgents = async () => {
    setAnalyzing(true)
    setActiveAgent('all')
    setResults(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: 'all' })
      })

      const data = await response.json()
      setResults(data)
    } catch (error) {
      console.error('Error running agents:', error)
      setResults({ error: 'Failed to analyze trends' })
    } finally {
      setAnalyzing(false)
      setActiveAgent(null)
    }
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🤖 YouTube Trends AI Agents
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Deploy specialized AI agents to discover and analyze YouTube trends
          </p>
          <button
            onClick={runAllAgents}
            disabled={analyzing}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {analyzing && activeAgent === 'all' ? '🔄 Analyzing All...' : '🚀 Run All Agents'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onRun={runAgent}
              isActive={activeAgent === agent.id}
              disabled={analyzing}
            />
          ))}
        </div>

        {results && <TrendResults results={results} />}
      </div>
    </main>
  )
}
