interface Agent {
  id: string
  name: string
  description: string
  icon: string
  color: string
}

interface AgentCardProps {
  agent: Agent
  onRun: (agentId: string) => void
  isActive: boolean
  disabled: boolean
}

export function AgentCard({ agent, onRun, isActive, disabled }: AgentCardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all transform hover:scale-105 hover:shadow-2xl">
      <div className={`text-5xl mb-4 bg-gradient-to-r ${agent.color} bg-clip-text text-transparent`}>
        {agent.icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{agent.name}</h3>
      <p className="text-gray-300 mb-4 text-sm">{agent.description}</p>
      <button
        onClick={() => onRun(agent.id)}
        disabled={disabled}
        className={`w-full px-4 py-2 bg-gradient-to-r ${agent.color} text-white font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {isActive ? '🔄 Analyzing...' : '▶ Run Agent'}
      </button>
    </div>
  )
}
