import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect, useCallback } from 'react'
import styles from '../styles/App.module.css'

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

const DEFAULT_HABITS = [
  { id: 1, name: 'Morning Run', icon: '🏃', color: '#e8461a', target: 1 },
  { id: 2, name: 'Read 30 min', icon: '📚', color: '#4a7c59', target: 1 },
  { id: 3, name: 'Meditate', icon: '🧘', color: '#c9a84c', target: 1 },
  { id: 4, name: 'Drink 8 Glasses', icon: '💧', color: '#3b82f6', target: 8 },
]

const ICONS = ['🏃','📚','🧘','💧','💪','🥗','😴','✍️','🎸','🧠','🚴','🏊','🌿','🎯','🛁']
const COLORS = ['#e8461a','#4a7c59','#c9a84c','#3b82f6','#8b5cf6','#ec4899','#f59e0b','#10b981']

function getTodayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}

function getDateKey(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}

function getStreak(completions, habitId) {
  let streak = 0
  let offset = 0
  while (true) {
    const key = getDateKey(-offset)
    if (completions[key]?.[habitId]) {
      streak++
      offset++
    } else {
      break
    }
  }
  return streak
}

function getLast7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return {
      key: `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,
      label: DAYS_OF_WEEK[d.getDay()],
      date: d.getDate(),
      isToday: i === 6,
    }
  })
}

function getLast30Days() {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  })
}

export default function App() {
  const [habits, setHabits] = useState(DEFAULT_HABITS)
  const [completions, setCompletions] = useState({})
  const [view, setView] = useState('today') // today | stats | manage
  const [showAdd, setShowAdd] = useState(false)
  const [newHabit, setNewHabit] = useState({ name: '', icon: '🎯', color: '#e8461a', target: 1 })
  const [celebrating, setCelebrating] = useState(null)
  const [mounted, setMounted] = useState(false)

  const today = getTodayKey()
  const last7 = getLast7Days()
  const last30 = getLast30Days()

  useEffect(() => {
    setMounted(true)
    try {
      const h = localStorage.getItem('hf_habits')
      const c = localStorage.getItem('hf_completions')
      if (h) setHabits(JSON.parse(h))
      if (c) setCompletions(JSON.parse(c))
    } catch {}
  }, [])

  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem('hf_habits', JSON.stringify(habits))
      localStorage.setItem('hf_completions', JSON.stringify(completions))
    } catch {}
  }, [habits, completions, mounted])

  const toggleCompletion = useCallback((habitId) => {
    setCompletions(prev => {
      const day = prev[today] || {}
      const habit = habits.find(h => h.id === habitId)
      const target = habit?.target || 1
      const current = day[habitId] || 0
      const next = current >= target ? 0 : current + 1
      const updated = { ...prev, [today]: { ...day, [habitId]: next } }
      if (next === target) {
        setCelebrating(habitId)
        setTimeout(() => setCelebrating(null), 800)
      }
      return updated
    })
  }, [today, habits])

  const addHabit = () => {
    if (!newHabit.name.trim()) return
    const h = { ...newHabit, id: Date.now(), name: newHabit.name.trim() }
    setHabits(prev => [...prev, h])
    setNewHabit({ name: '', icon: '🎯', color: '#e8461a', target: 1 })
    setShowAdd(false)
  }

  const deleteHabit = (id) => {
    if (confirm('Delete this habit?')) {
      setHabits(prev => prev.filter(h => h.id !== id))
    }
  }

  const todayCompletions = completions[today] || {}
  const todayDone = habits.filter(h => (todayCompletions[h.id] || 0) >= (h.target || 1)).length
  const todayPercent = habits.length ? Math.round((todayDone / habits.length) * 100) : 0
  const now = new Date()
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening'

  if (!mounted) return null

  return (
    <>
      <Head><title>HabitForge — My Habits</title></Head>
      <div className={styles.appShell}>

        {/* SIDEBAR */}
        <aside className={styles.sidebar}>
          <Link href="/" className={styles.sidebarLogo}>
            <span>◆</span> HabitForge
          </Link>
          <nav className={styles.sidebarNav}>
            {[
              { id: 'today', icon: '✦', label: 'Today' },
              { id: 'stats', icon: '◎', label: 'Progress' },
              { id: 'manage', icon: '◈', label: 'Habits' },
            ].map(item => (
              <button
                key={item.id}
                className={`${styles.navItem} ${view === item.id ? styles.navActive : ''}`}
                onClick={() => setView(item.id)}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className={styles.sidebarBottom}>
            <div className={styles.todayRing}>
              <svg viewBox="0 0 36 36" className={styles.ringCircle}>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.9" fill="none"
                  stroke="var(--accent)" strokeWidth="3"
                  strokeDasharray={`${todayPercent} ${100 - todayPercent}`}
                  strokeLinecap="round"
                  transform="rotate(-90 18 18)"
                  style={{ transition: 'stroke-dasharray 0.5s ease' }}
                />
              </svg>
              <span className={styles.ringPercent}>{todayPercent}%</span>
            </div>
            <div className={styles.sidebarProgress}>
              <strong>{todayDone}/{habits.length}</strong>
              <span>done today</span>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className={styles.main}>

          {/* TODAY VIEW */}
          {view === 'today' && (
            <div className={styles.viewContent}>
              <div className={styles.pageHeader}>
                <div>
                  <p className={styles.greeting}>{greeting} 👋</p>
                  <h1 className={styles.pageTitle}>
                    {todayPercent === 100 ? "All done! 🎉" : todayPercent > 50 ? "Keep going!" : "Let's build."}
                  </h1>
                  <p className={styles.dateLabel}>
                    {now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </p>
                </div>
                <div className={styles.todayProgress}>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${todayPercent}%` }} />
                  </div>
                  <span>{todayDone} of {habits.length} habits</span>
                </div>
              </div>

              {/* WEEK ROW */}
              <div className={styles.weekRow}>
                {last7.map(day => {
                  const doneCount = habits.filter(h => (completions[day.key]?.[h.id] || 0) >= (h.target || 1)).length
                  const pct = habits.length ? doneCount / habits.length : 0
                  return (
                    <div key={day.key} className={`${styles.dayCell} ${day.isToday ? styles.dayCellToday : ''}`}>
                      <span className={styles.dayLabel}>{day.label}</span>
                      <div className={styles.dayBubble} style={{
                        background: pct === 0 ? 'transparent' : `rgba(232,70,26,${0.15 + pct * 0.85})`,
                        border: day.isToday ? '2px solid var(--accent)' : '2px solid var(--border)'
                      }}>
                        {day.date}
                      </div>
                      <span className={styles.dayCount}>{doneCount}/{habits.length}</span>
                    </div>
                  )
                })}
              </div>

              {/* HABITS LIST */}
              <div className={styles.habitsList}>
                {habits.map((habit, i) => {
                  const count = todayCompletions[habit.id] || 0
                  const done = count >= (habit.target || 1)
                  const streak = getStreak(completions, habit.id)
                  return (
                    <div
                      key={habit.id}
                      className={`${styles.habitCard} ${done ? styles.habitDone : ''} ${celebrating === habit.id ? styles.celebrating : ''}`}
                      style={{ animationDelay: `${i * 0.05}s`, '--habit-color': habit.color }}
                      onClick={() => toggleCompletion(habit.id)}
                    >
                      <div className={styles.habitLeft}>
                        <div className={`${styles.habitCheck} ${done ? styles.habitChecked : ''}`}
                          style={{ background: done ? habit.color : 'transparent', borderColor: done ? habit.color : 'var(--border)' }}>
                          {done ? '✓' : ''}
                        </div>
                        <div className={styles.habitInfo}>
                          <div className={styles.habitName}>
                            <span className={styles.habitEmoji}>{habit.icon}</span>
                            {habit.name}
                          </div>
                          {habit.target > 1 && (
                            <div className={styles.habitSubProgress}>
                              <div className={styles.subBar}>
                                <div className={styles.subFill} style={{ width: `${Math.min(count / habit.target, 1) * 100}%`, background: habit.color }} />
                              </div>
                              <span>{count}/{habit.target}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className={styles.habitRight}>
                        {streak > 0 && (
                          <div className={styles.streakBadge}>
                            🔥 {streak}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}

                <button className={styles.addHabitBtn} onClick={() => { setShowAdd(true); setView('manage') }}>
                  <span>+</span> Add a habit
                </button>
              </div>
            </div>
          )}

          {/* STATS VIEW */}
          {view === 'stats' && (
            <div className={styles.viewContent}>
              <div className={styles.pageHeader}>
                <div>
                  <p className={styles.greeting}>Your progress</p>
                  <h1 className={styles.pageTitle}>Consistency is key.</h1>
                </div>
              </div>

              {/* Overall stats */}
              <div className={styles.statsRow}>
                {[
                  { label: 'Best Streak', value: Math.max(...habits.map(h => getStreak(completions, h.id)), 0) + ' days', icon: '🔥' },
                  { label: 'This Week', value: last7.reduce((acc, day) => acc + habits.filter(h => (completions[day.key]?.[h.id] || 0) >= (h.target || 1)).length, 0) + ' done', icon: '📅' },
                  { label: 'Total Habits', value: habits.length, icon: '✦' },
                  { label: 'Today', value: todayPercent + '%', icon: '⬡' },
                ].map(s => (
                  <div key={s.label} className={styles.statCard}>
                    <span className={styles.statIcon}>{s.icon}</span>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Habit breakdown */}
              <h2 className={styles.subHeading}>Habit Breakdown</h2>
              <div className={styles.habitBreakdown}>
                {habits.map(habit => {
                  const streak = getStreak(completions, habit.id)
                  const completedDays = last30.filter(k => (completions[k]?.[habit.id] || 0) >= (habit.target || 1)).length
                  const rate = Math.round((completedDays / 30) * 100)
                  return (
                    <div key={habit.id} className={styles.breakdownCard}>
                      <div className={styles.breakdownTop}>
                        <span className={styles.habitEmoji} style={{ fontSize: '1.5rem' }}>{habit.icon}</span>
                        <div>
                          <strong>{habit.name}</strong>
                          <span className={styles.breakdownSub}>{completedDays}/30 days this month</span>
                        </div>
                        <div className={styles.breakdownStreak}>🔥 {streak}</div>
                      </div>
                      <div className={styles.rateBar}>
                        <div className={styles.rateFill} style={{ width: `${rate}%`, background: habit.color }} />
                      </div>
                      <div className={styles.rateLabel}>
                        <span>{rate}% completion rate</span>
                        <span>{rate >= 80 ? '🌟 Excellent' : rate >= 50 ? '👍 Good' : '💪 Keep going'}</span>
                      </div>

                      {/* Heatmap last 30 */}
                      <div className={styles.heatmap}>
                        {last30.map(k => {
                          const done = (completions[k]?.[habit.id] || 0) >= (habit.target || 1)
                          return (
                            <div
                              key={k}
                              className={styles.heatCell}
                              style={{ background: done ? habit.color : 'var(--border)' }}
                              title={k}
                            />
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* MANAGE VIEW */}
          {view === 'manage' && (
            <div className={styles.viewContent}>
              <div className={styles.pageHeader}>
                <div>
                  <p className={styles.greeting}>Customise</p>
                  <h1 className={styles.pageTitle}>Your habits.</h1>
                </div>
                <button className={styles.btnAccent} onClick={() => setShowAdd(!showAdd)}>
                  {showAdd ? '✕ Cancel' : '+ New Habit'}
                </button>
              </div>

              {/* ADD HABIT FORM */}
              {showAdd && (
                <div className={styles.addForm}>
                  <h3>Create New Habit</h3>
                  <div className={styles.formRow}>
                    <input
                      className={styles.input}
                      placeholder="Habit name..."
                      value={newHabit.name}
                      onChange={e => setNewHabit(p => ({ ...p, name: e.target.value }))}
                      onKeyDown={e => e.key === 'Enter' && addHabit()}
                      autoFocus
                    />
                  </div>
                  <div className={styles.formRow}>
                    <label className={styles.formLabel}>Icon</label>
                    <div className={styles.iconPicker}>
                      {ICONS.map(ic => (
                        <button
                          key={ic}
                          className={`${styles.iconBtn} ${newHabit.icon === ic ? styles.iconSelected : ''}`}
                          onClick={() => setNewHabit(p => ({ ...p, icon: ic }))}
                        >{ic}</button>
                      ))}
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <label className={styles.formLabel}>Color</label>
                    <div className={styles.colorPicker}>
                      {COLORS.map(c => (
                        <button
                          key={c}
                          className={`${styles.colorBtn} ${newHabit.color === c ? styles.colorSelected : ''}`}
                          style={{ background: c }}
                          onClick={() => setNewHabit(p => ({ ...p, color: c }))}
                        />
                      ))}
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <label className={styles.formLabel}>Daily target</label>
                    <div className={styles.targetRow}>
                      <button className={styles.targetBtn} onClick={() => setNewHabit(p => ({ ...p, target: Math.max(1, p.target - 1) }))}>−</button>
                      <span className={styles.targetVal}>{newHabit.target}</span>
                      <button className={styles.targetBtn} onClick={() => setNewHabit(p => ({ ...p, target: p.target + 1 }))}>+</button>
                      <span style={{ fontSize: '0.85rem', color: 'rgba(13,13,13,0.5)' }}>
                        {newHabit.target === 1 ? 'once per day' : `times per day`}
                      </span>
                    </div>
                  </div>
                  <button className={styles.btnAccent} onClick={addHabit} style={{ marginTop: '0.5rem' }}>
                    ✓ Add Habit
                  </button>
                </div>
              )}

              {/* HABITS LIST TO MANAGE */}
              <div className={styles.manageList}>
                {habits.map((habit) => {
                  const streak = getStreak(completions, habit.id)
                  return (
                    <div key={habit.id} className={styles.manageCard}>
                      <div className={styles.manageLeft} style={{ borderLeft: `4px solid ${habit.color}` }}>
                        <span style={{ fontSize: '1.5rem' }}>{habit.icon}</span>
                        <div>
                          <strong>{habit.name}</strong>
                          <span className={styles.breakdownSub}>
                            Target: {habit.target}x daily · {streak > 0 ? `🔥 ${streak} day streak` : 'No current streak'}
                          </span>
                        </div>
                      </div>
                      <button className={styles.deleteBtn} onClick={() => deleteHabit(habit.id)}>
                        🗑
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </main>

        {/* MOBILE NAV */}
        <nav className={styles.mobileNav}>
          {[
            { id: 'today', icon: '✦', label: 'Today' },
            { id: 'stats', icon: '◎', label: 'Progress' },
            { id: 'manage', icon: '◈', label: 'Habits' },
          ].map(item => (
            <button
              key={item.id}
              className={`${styles.mobileNavItem} ${view === item.id ? styles.mobileNavActive : ''}`}
              onClick={() => setView(item.id)}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}
