'use client'

import { useState, useEffect } from 'react'
import { Sun, Scissors, Search, Eye, Plus, Minus, Trophy } from 'lucide-react'
import { categories, type Question, type Category } from '../data/questions'
import QuestionModal, { type Award } from './QuestionModal'

interface Team {
  name: string
  score: number
}

type GamePhase = 'setup' | 'playing' | 'finished'

const POINT_VALUES = [100, 200, 300, 400]

export const TEAM_COLORS = [
  '#3B82F6', // blue
  '#F59E0B', // amber
  '#EF4444', // red
  '#8B5CF6', // violet
  '#EC4899', // pink
  '#10B981', // emerald
]

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  sun: <Sun size={22} />,
  scissors: <Scissors size={22} />,
  search: <Search size={22} />,
  eye: <Eye size={22} />,
}

function makeTeams(count: number): Team[] {
  return Array.from({ length: count }, (_, i) => ({ name: `Team ${i + 1}`, score: 0 }))
}

export default function GameBoard() {
  const [phase, setPhase] = useState<GamePhase>('setup')
  const [teamCount, setTeamCount] = useState(3)
  const [teams, setTeams] = useState<Team[]>(makeTeams(3))
  // value: winning team index, or -1 for skip/split
  const [answeredBy, setAnsweredBy] = useState<Record<string, number>>({})
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null)
  const [activeCategory, setActiveCategory] = useState<Category | null>(null)
  const [readOnlyModal, setReadOnlyModal] = useState(false)

  const totalQuestions = categories.reduce((sum, cat) => sum + cat.questions.length, 0)
  const answeredCount = Object.keys(answeredBy).length

  useEffect(() => {
    if (answeredCount === totalQuestions && phase === 'playing') {
      setPhase('finished')
    }
  }, [answeredCount, totalQuestions, phase])

  function changeTeamCount(delta: number) {
    const next = Math.min(6, Math.max(2, teamCount + delta))
    setTeamCount(next)
    setTeams((prev) => {
      if (next > prev.length) {
        return [
          ...prev,
          ...Array.from({ length: next - prev.length }, (_, i) => ({
            name: `Team ${prev.length + i + 1}`,
            score: 0,
          })),
        ]
      }
      return prev.slice(0, next)
    })
  }

  function openQuestion(question: Question, category: Category) {
    setActiveQuestion(question)
    setActiveCategory(category)
    setReadOnlyModal(question.id in answeredBy)
  }

  function closeModal() {
    setActiveQuestion(null)
    setActiveCategory(null)
    setReadOnlyModal(false)
  }

  function awardPoints(awards: Award[]) {
    if (!activeQuestion) return
    setTeams((prev) => {
      const next = [...prev]
      for (const { teamIndex, pts } of awards) {
        next[teamIndex] = { ...next[teamIndex], score: next[teamIndex].score + pts }
      }
      return next
    })
    const winnerIndex = awards.length === 1 ? awards[0].teamIndex : -1
    setAnsweredBy((prev) => ({ ...prev, [activeQuestion.id]: winnerIndex }))
    closeModal()
  }

  function skipQuestion() {
    if (!activeQuestion) return
    setAnsweredBy((prev) => ({ ...prev, [activeQuestion.id]: -1 }))
    closeModal()
  }

  function resetGame() {
    setPhase('setup')
    setTeams(makeTeams(teamCount))
    setAnsweredBy({})
    setReadOnlyModal(false)
  }

  // ─── Setup ────────────────────────────────────────────────────────────────
  if (phase === 'setup') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <p className="text-primary text-xs uppercase tracking-widest mb-2">CodePath Tech Exchange</p>
            <h1 className="text-3xl font-bold text-white leading-tight">Resume Glows &amp; Grows</h1>
            <p className="text-slate-500 text-sm mt-1">Jeopardy</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            {/* Team count */}
            <div>
              <label className="text-slate-400 text-xs uppercase tracking-widest block mb-3">
                Number of Teams
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => changeTeamCount(-1)}
                  disabled={teamCount <= 2}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus size={15} />
                </button>
                <span className="text-white font-bold text-xl w-6 text-center tabular-nums">{teamCount}</span>
                <button
                  onClick={() => changeTeamCount(1)}
                  disabled={teamCount >= 6}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Team names */}
            <div className="space-y-2">
              <label className="text-slate-400 text-xs uppercase tracking-widest block">Team Names</label>
              {teams.map((team, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: TEAM_COLORS[i] }}
                  />
                  <input
                    type="text"
                    value={team.name}
                    onChange={(e) =>
                      setTeams((prev) =>
                        prev.map((t, idx) => (idx === i ? { ...t, name: e.target.value } : t))
                      )
                    }
                    className="flex-1 bg-slate-950 border border-slate-800 focus:border-primary rounded-lg px-3 py-2 text-white text-sm outline-none transition-colors"
                    placeholder={`Team ${i + 1}`}
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => setPhase('playing')}
              className="w-full bg-primary hover:bg-primary-light active:bg-primary-dark text-slate-950 font-semibold py-3 rounded-xl transition-colors text-sm tracking-wide"
            >
              Begin Game
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ─── Winner ────────────────────────────────────────────────────────────────
  if (phase === 'finished') {
    const sorted = [...teams].sort((a, b) => b.score - a.score)
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
        <div className="text-center">
          <Trophy size={48} className="text-primary mx-auto mb-4" />
          <p className="text-slate-500 text-sm uppercase tracking-widest mb-1">Winner</p>
          <h1 className="text-5xl font-bold text-white mb-1">{sorted[0].name}</h1>
          <p className="text-primary text-xl mb-10">{sorted[0].score} points</p>

          <div className="space-y-2 mb-10 text-left w-64 mx-auto">
            {sorted.map((t, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-slate-600 text-xs w-4">#{i + 1}</span>
                  <span className="text-slate-300 text-sm">{t.name}</span>
                </div>
                <span className="text-primary font-bold text-sm tabular-nums">{t.score} pts</span>
              </div>
            ))}
          </div>

          <button
            onClick={resetGame}
            className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 px-8 rounded-xl transition-colors text-sm"
          >
            Play Again
          </button>
        </div>
      </div>
    )
  }

  // ─── Board ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-950 p-4 pb-8">

      {/* Top bar */}
      <div className="max-w-5xl mx-auto mb-4 flex items-center gap-3">
        <p className="text-slate-600 text-xs uppercase tracking-widest shrink-0">CodePath CiT</p>
        <div className="flex-1 h-px bg-slate-800" />
        <p className="text-slate-600 text-xs tabular-nums shrink-0">{answeredCount}/{totalQuestions} played</p>
        <button
          onClick={() => setPhase('finished')}
          className="text-xs text-slate-600 hover:text-red-400 border border-slate-800 hover:border-red-900/60 rounded-lg px-3 py-1 transition-colors"
        >
          Finish
        </button>
      </div>

      {/* Score Panel */}
      <div className="flex flex-wrap justify-center gap-2 mb-5 max-w-5xl mx-auto">
        {teams.map((team, i) => (
          <div
            key={i}
            className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-2.5 text-center min-w-[100px]"
            style={{ borderColor: TEAM_COLORS[i] + '30' }}
          >
            <div className="flex items-center justify-center gap-1.5 mb-0.5">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: TEAM_COLORS[i] }} />
              <div className="text-slate-400 text-xs truncate max-w-[110px]">{team.name}</div>
            </div>
            <div className="text-lg font-bold tabular-nums" style={{ color: team.score < 0 ? '#EF4444' : TEAM_COLORS[i] }}>
              {team.score}
            </div>
          </div>
        ))}
      </div>

      {/* Board Grid */}
      <div className="grid grid-cols-4 gap-2 max-w-5xl mx-auto">

        {/* Category Headers */}
        {categories.map((cat) => (
          <div
            key={cat.key}
            className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col items-center gap-2 min-h-[88px] justify-center"
          >
            <span className="text-primary">{CATEGORY_ICONS[cat.icon]}</span>
            <span className="text-slate-300 font-semibold text-xs text-center leading-tight">{cat.name}</span>
          </div>
        ))}

        {/* Question Cells */}
        {POINT_VALUES.map((points) =>
          categories.map((cat) => {
            const question = cat.questions.find((q) => q.points === points)
            if (!question) return null
            const isAnswered = question.id in answeredBy
            const winnerIdx = answeredBy[question.id] ?? -1
            const teamColor = isAnswered && winnerIdx >= 0 ? TEAM_COLORS[winnerIdx] : null
            const isMC = question.type === 'multiple-choice'

            return (
              <button
                key={`${cat.key}-${points}`}
                onClick={() => openQuestion(question, cat)}
                className={[
                  'rounded-xl transition-all duration-100 min-h-[80px] flex flex-col items-center justify-center gap-1 border',
                  isAnswered
                    ? 'bg-slate-900/40 cursor-pointer hover:bg-slate-800/40'
                    : 'bg-slate-800 hover:bg-slate-700 border-slate-700 hover:border-primary/50 cursor-pointer hover:scale-[1.02] active:scale-100',
                ].join(' ')}
                style={teamColor ? { borderColor: teamColor + '55' } : isAnswered ? { borderColor: '#0f172a' } : {}}
              >
                {isAnswered ? (
                  <>
                    <span
                      className="font-bold text-xl tabular-nums line-through"
                      style={{ color: teamColor ?? '#334155' }}
                    >
                      ${points}
                    </span>
                    {teamColor && (
                      <span className="text-xs font-medium" style={{ color: teamColor }}>
                        {teams[winnerIdx]?.name}
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <span className="text-white font-bold text-xl tabular-nums">${points}</span>
                    <span className={`text-xs ${isMC ? 'text-primary/70' : 'text-slate-600'}`}>
                      {isMC ? 'MC' : 'Open'}
                    </span>
                  </>
                )}
              </button>
            )
          })
        )}
      </div>

      {/* Question Modal */}
      {activeQuestion && activeCategory && (
        <QuestionModal
          question={activeQuestion}
          category={activeCategory}
          teams={teams}
          readOnly={readOnlyModal}
          onAward={awardPoints}
          onSkip={skipQuestion}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
