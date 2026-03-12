'use client'

import { useState, useEffect } from 'react'
import { Timer, X, Check } from 'lucide-react'
import { type Question, type Category } from '../data/questions'

interface Team {
  name: string
  score: number
}

export interface Award {
  teamIndex: number
  pts: number
}

interface Props {
  question: Question
  category: Category
  teams: Team[]
  onAward: (awards: Award[]) => void
  onSkip: () => void
  onClose: () => void
}

function openFacilitatorNotes(content: string) {
  const safe = content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Facilitator Notes</title><style>
    body{background:#0f172a;color:#cbd5e1;font-family:system-ui,sans-serif;padding:24px;font-size:15px;line-height:1.75;margin:0}
    h2{color:#3EB98A;font-size:11px;text-transform:uppercase;letter-spacing:.1em;margin:0 0 14px}
    pre{white-space:pre-wrap;word-break:break-word;margin:0}
  </style></head><body><h2>Facilitator Notes</h2><pre>${safe}</pre></body></html>`
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  window.open(url, '_blank', 'width=520,height=420,toolbar=0,menubar=0,location=0,scrollbars=1')
}

export default function QuestionModal({ question, category, teams, onAward, onSkip, onClose }: Props) {
  const [timeLeft, setTimeLeft] = useState(60)
  const [timerActive, setTimerActive] = useState(false)
  const [answerRevealed, setAnswerRevealed] = useState(false)
  const [teamAnswers, setTeamAnswers] = useState<(number | null)[]>(() => Array(teams.length).fill(null))

  useEffect(() => {
    if (!timerActive || timeLeft === 0) return
    const t = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft, timerActive])

  // MC: auto-reveal and auto-confirm 2s later when timer runs out
  useEffect(() => {
    if (timeLeft !== 0 || !isMC || answerRevealed) return
    setTimerActive(false)
    setAnswerRevealed(true)
    const winners = teams.map((_, i) => i).filter((i) => teamAnswers[i] === question.correctOptionIndex)
    const autoClose = setTimeout(() => {
      if (winners.length > 0) {
        const pts = Math.floor(question.points / winners.length)
        onAward(winners.map((i) => ({ teamIndex: i, pts })))
      } else {
        onSkip()
      }
    }, 2000)
    return () => clearTimeout(autoClose)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft])

  const timerPct = (timeLeft / 60) * 100
  const timerColor = timeLeft <= 10 ? '#EF4444' : timeLeft <= 20 ? '#F59E0B' : '#3EB98A'

  const isMC = question.type === 'multiple-choice'

  function computeAwards(): Award[] {
    if (!isMC || question.correctOptionIndex === undefined) return []
    const winners = teams.map((_, i) => i).filter((i) => teamAnswers[i] === question.correctOptionIndex)
    if (winners.length === 0) return []
    const pts = Math.floor(question.points / winners.length)
    return winners.map((i) => ({ teamIndex: i, pts }))
  }

  function handleConfirm() {
    const awards = computeAwards()
    if (awards.length > 0) {
      onAward(awards)
    } else {
      onSkip()
    }
  }

  function optionState(index: number) {
    if (!answerRevealed) return 'default'
    if (index === question.correctOptionIndex) return 'correct'
    if (teamAnswers.some((a) => a === index)) return 'wrong'
    return 'dim'
  }

  const optionStyles: Record<string, string> = {
    default: 'border-slate-700 bg-slate-800/60 text-slate-200',
    correct: 'border-primary bg-primary-dim text-primary',
    wrong: 'border-red-500 bg-red-900/30 text-red-300 line-through opacity-60',
    dim: 'border-slate-800 bg-slate-900/40 text-slate-600',
  }

  const awards = answerRevealed ? computeAwards() : []
  const facilitatorContent = isMC ? question.answerExplanation : question.suggestedAnswer

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <span className="text-slate-400 text-sm">{category.name}</span>
          <div className="flex items-center gap-3">
            <span className="text-primary font-bold text-lg">${question.points}</span>
            <span className="text-xs px-2 py-0.5 rounded-full border border-slate-700 text-slate-500 uppercase tracking-wider">
              {isMC ? 'Multiple Choice' : 'Open Ended'}
            </span>
            {facilitatorContent && (
              <button
                onClick={() => openFacilitatorNotes(facilitatorContent)}
                className="text-xs px-2 py-0.5 rounded-full border border-slate-700 text-slate-500 hover:text-primary hover:border-primary/40 transition-colors"
                title="Open in separate window (facilitator only)"
              >
                Notes
              </button>
            )}
            <button onClick={onClose} className="text-slate-600 hover:text-slate-300 transition-colors p-1">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Prompt */}
        {question.prompt && (
          <div className="px-6 pt-5">
            <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-300 text-sm overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
              {question.prompt}
            </pre>
          </div>
        )}

        {/* Challenge */}
        <div className="px-6 py-4">
          <p className="text-white text-base leading-relaxed whitespace-pre-line">{question.challenge}</p>
        </div>

        {/* MC Options (read-only display) */}
        {isMC && question.options && (
          <div className="px-6 pb-2 space-y-2">
            {question.options.map((opt, i) => {
              const state = optionState(i)
              return (
                <div
                  key={i}
                  className={`w-full text-left border rounded-xl px-4 py-3 text-sm flex items-start gap-3 ${optionStyles[state]}`}
                >
                  <span className="font-mono font-bold shrink-0 mt-0.5 text-slate-500">{opt.label}</span>
                  <span className="flex-1">{opt.text}</span>
                  {state === 'correct' && <Check size={16} className="text-primary shrink-0 ml-auto mt-0.5" />}
                </div>
              )
            })}
          </div>
        )}

        {/* MC: Team Answer Selection (before reveal) */}
        {isMC && question.options && !answerRevealed && (
          <div className="px-6 pb-4 mt-3 space-y-3">
            <p className="text-slate-600 text-xs uppercase tracking-widest">Team Answers</p>
            {teams.map((team, ti) => (
              <div key={ti} className="flex items-center gap-2">
                <span className="text-slate-400 text-xs w-20 truncate shrink-0">{team.name}</span>
                <div className="flex gap-1.5">
                  {question.options!.map((opt, oi) => (
                    <button
                      key={oi}
                      onClick={() =>
                        setTeamAnswers((prev) => {
                          const next = [...prev]
                          next[ti] = prev[ti] === oi ? null : oi
                          return next
                        })
                      }
                      className={`w-8 h-8 rounded-lg text-xs font-mono font-bold border transition-colors ${
                        teamAnswers[ti] === oi
                          ? 'bg-primary-dim border-primary text-primary'
                          : 'bg-slate-800 border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <button
              onClick={() => { setAnswerRevealed(true); setTimerActive(false) }}
              className="mt-1 text-sm text-primary/70 hover:text-primary transition-colors underline underline-offset-2"
            >
              Reveal Answer
            </button>
          </div>
        )}

        {/* MC: Post-Reveal Score Result */}
        {isMC && answerRevealed && (
          <div className="px-6 pb-4 mt-2 space-y-2">
            {teams.map((team, ti) => {
              const chose = teamAnswers[ti]
              const isCorrect = chose === question.correctOptionIndex
              const award = awards.find((a) => a.teamIndex === ti)
              return (
                <div
                  key={ti}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 border text-sm ${
                    isCorrect
                      ? 'bg-primary-dim border-primary/40 text-primary'
                      : chose !== null
                      ? 'bg-red-900/20 border-red-900/40 text-red-400'
                      : 'bg-slate-800/40 border-slate-800 text-slate-600'
                  }`}
                >
                  <span>{team.name}</span>
                  <span className="font-mono font-bold">
                    {award ? `+$${award.pts}` : chose !== null ? 'Wrong' : 'No answer'}
                  </span>
                </div>
              )
            })}
            <button
              onClick={handleConfirm}
              className="w-full mt-1 bg-primary/20 hover:bg-primary/30 border border-primary/40 text-primary rounded-xl py-2.5 text-sm font-medium transition-colors"
            >
              Confirm & Close
            </button>
          </div>
        )}

        {/* Timer — hidden on MC once any team has selected an answer */}
        {!(isMC && teamAnswers.some((a) => a !== null)) && (
        <div className="px-6 pb-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Timer size={16} style={{ color: timerColor }} />
            <span className="font-mono font-bold text-2xl tabular-nums" style={{ color: timerColor }}>
              {String(timeLeft).padStart(2, '0')}
            </span>
          </div>
          <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{ width: `${timerPct}%`, backgroundColor: timerColor }}
            />
          </div>
          {!timerActive ? (
            <button
              onClick={() => setTimerActive(true)}
              className="text-xs text-slate-500 hover:text-slate-300 border border-slate-700 rounded-lg px-3 py-1.5 transition-colors"
            >
              Start
            </button>
          ) : (
            <button
              onClick={() => { setTimerActive(false); setTimeLeft(60) }}
              className="text-xs text-slate-500 hover:text-slate-300 border border-slate-700 rounded-lg px-3 py-1.5 transition-colors"
            >
              Reset
            </button>
          )}
        </div>
        )}

        {/* Award Points (open-ended only) */}
        {!isMC && (
          <div className="px-6 pb-4">
            <p className="text-slate-600 text-xs mb-2 uppercase tracking-widest">Award Points</p>
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${Math.min(teams.length, 3)}, 1fr)` }}
            >
              {teams.map((team, i) => (
                <button
                  key={i}
                  onClick={() => onAward([{ teamIndex: i, pts: question.points }])}
                  className="bg-primary-dim hover:bg-primary-muted border border-primary-muted hover:border-primary/50 text-white rounded-xl py-3 text-sm font-medium transition-all hover:scale-[1.02] active:scale-100"
                >
                  {team.name}
                  <span className="block text-primary text-xs mt-0.5">+${question.points}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer — skip only for open-ended */}
        {!isMC && (
          <div className="px-6 pb-6">
            <button
              onClick={onSkip}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 py-2.5 rounded-xl text-sm transition-colors"
            >
              Skip / No Winner
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
