import { DIMS } from '../../data/questions';
import { Link } from 'react-router-dom';

export function WelcomePage() {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">LLM Arena v2</h1>
        <p className="text-gray-400 text-lg">大模型能力盲测评估平台 — 10个评估维度 × 4个难度等级</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DIMS.map((dim) => (
          <Link
            key={dim.id}
            to={`/dim/${dim.id}`}
            className="group p-6 rounded-xl border border-gray-800 hover:border-gray-600 bg-gray-900/50 transition-all hover:scale-[1.02] hover:shadow-lg"
          >
            <div className="flex items-center gap-3 mb-3">
              <i className={`${dim.icon} text-2xl`} style={{ color: dim.color }} />
              <h2 className="text-xl font-semibold group-hover:text-white transition-colors">{dim.name}</h2>
            </div>
            <p className="text-gray-400 text-sm">{dim.desc}</p>
            <div className="mt-3 text-xs text-gray-500">
              {dim.autoScore ? '⚡ 自动评分' : '👁️ 盲测评分'}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
