interface TrendResultsProps {
  results: any
}

export function TrendResults({ results }: TrendResultsProps) {
  if (results.error) {
    return (
      <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6 backdrop-blur-lg">
        <h2 className="text-2xl font-bold text-red-200 mb-4">❌ Error</h2>
        <p className="text-red-100">{results.error}</p>
      </div>
    )
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
      <h2 className="text-3xl font-bold text-white mb-6">📊 Analysis Results</h2>

      {results.summary && (
        <div className="mb-8 p-6 bg-purple-500/20 rounded-lg border border-purple-500/30">
          <h3 className="text-xl font-bold text-white mb-3">Executive Summary</h3>
          <p className="text-gray-200">{results.summary}</p>
        </div>
      )}

      {results.trends && results.trends.length > 0 && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">🔥 Top Trends</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.trends.map((trend: any, index: number) => (
              <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-lg font-semibold text-white">{trend.title}</h4>
                  <span className="px-3 py-1 bg-green-500/30 text-green-200 rounded-full text-sm">
                    {trend.score || 'High'}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mb-2">{trend.description}</p>
                {trend.category && (
                  <span className="inline-block px-2 py-1 bg-blue-500/30 text-blue-200 rounded text-xs">
                    {trend.category}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {results.keywords && results.keywords.length > 0 && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">#️⃣ Trending Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {results.keywords.map((keyword: string, index: number) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-200 rounded-full border border-cyan-500/30"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {results.recommendations && results.recommendations.length > 0 && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-4">💡 Recommendations</h3>
          <div className="space-y-3">
            {results.recommendations.map((rec: string, index: number) => (
              <div key={index} className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30 flex items-start">
                <span className="text-2xl mr-3">💡</span>
                <p className="text-gray-200">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {results.agentResults && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">🤖 Individual Agent Reports</h3>
          <div className="space-y-4">
            {Object.entries(results.agentResults).map(([agentName, agentData]: [string, any]) => (
              <div key={agentName} className="p-6 bg-white/5 rounded-lg border border-white/10">
                <h4 className="text-xl font-bold text-white mb-3">{agentData.name}</h4>
                <p className="text-gray-300 mb-3">{agentData.summary}</p>
                {agentData.insights && agentData.insights.length > 0 && (
                  <ul className="space-y-2">
                    {agentData.insights.map((insight: string, idx: number) => (
                      <li key={idx} className="text-gray-200 text-sm flex items-start">
                        <span className="mr-2">•</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
        <p className="text-blue-200 text-sm">
          ℹ️ Analysis completed at {new Date().toLocaleString()}
        </p>
      </div>
    </div>
  )
}
