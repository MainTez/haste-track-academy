import { useDeferredValue, useEffect, useState } from 'react'
import './App.css'
import {
  academyStations,
  commandDeck,
  debuggingScenarios,
  examQuestions,
  navItems,
  projectStudio,
  referenceVault,
  sessionModes,
  sprintCalendar,
} from './data/academy.js'

const STORAGE_KEY = 'haste-track-academy-os-v3'

const defaultState = {
  activeView: 'dashboard',
  checkIns: [],
  completed: {},
  notes:
    'Use this as your war room:\n- what you built today\n- what broke\n- what to demo tomorrow\n- what to say in the exam',
  questionIndex: 0,
  search: '',
  selectedSprintId: sprintCalendar[0].id,
  selectedStationId: academyStations[0].id,
  sessionMode: sessionModes[1].minutes,
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function toDateKey(date) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

function shiftDate(baseDate, offset) {
  const nextDate = new Date(baseDate)
  nextDate.setDate(nextDate.getDate() + offset)
  return nextDate
}

function sortDateKeys(keys) {
  return [...new Set(keys)].sort((left, right) => left.localeCompare(right))
}

function computeStreak(checkIns, todayKey) {
  const loggedDays = new Set(checkIns)
  const yesterdayKey = toDateKey(shiftDate(new Date(), -1))

  if (!loggedDays.has(todayKey) && !loggedDays.has(yesterdayKey)) {
    return 0
  }

  let streak = 0
  let cursor = loggedDays.has(todayKey) ? new Date() : shiftDate(new Date(), -1)

  while (loggedDays.has(toDateKey(cursor))) {
    streak += 1
    cursor = shiftDate(cursor, -1)
  }

  return streak
}

function buildStationTasks(station) {
  const groups = [
    ['Checkpoint', station.checkpoints],
    ['Build', station.builds],
  ]

  return groups.flatMap(([group, items]) =>
    items.map((item, index) => ({
      id: `${station.id}-${group.toLowerCase()}-${index}-${slugify(item)}`,
      group,
      label: item,
    })),
  )
}

function buildSprintTasks(day) {
  return day.focus.map((item, index) => ({
    id: `${day.id}-focus-${index}-${slugify(item)}`,
    label: item,
  }))
}

function loadState() {
  if (typeof window === 'undefined') {
    return defaultState
  }

  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY)

    if (!rawState) {
      return defaultState
    }

    const parsed = JSON.parse(rawState)

    return {
      activeView:
        typeof parsed.activeView === 'string'
          ? parsed.activeView
          : defaultState.activeView,
      checkIns: Array.isArray(parsed.checkIns) ? sortDateKeys(parsed.checkIns) : [],
      completed:
        parsed.completed && typeof parsed.completed === 'object'
          ? parsed.completed
          : {},
      notes: typeof parsed.notes === 'string' ? parsed.notes : defaultState.notes,
      questionIndex:
        typeof parsed.questionIndex === 'number' ? parsed.questionIndex : 0,
      search: typeof parsed.search === 'string' ? parsed.search : '',
      selectedSprintId:
        typeof parsed.selectedSprintId === 'string'
          ? parsed.selectedSprintId
          : defaultState.selectedSprintId,
      selectedStationId:
        typeof parsed.selectedStationId === 'string'
          ? parsed.selectedStationId
          : defaultState.selectedStationId,
      sessionMode:
        typeof parsed.sessionMode === 'number'
          ? parsed.sessionMode
          : defaultState.sessionMode,
    }
  } catch {
    return defaultState
  }
}

function matchesQuery(query, values) {
  if (!query) {
    return true
  }

  const haystack = values.join(' ').toLowerCase()
  return haystack.includes(query)
}

function NavButton({ item, active, onClick }) {
  return (
    <button
      className={`nav-button${active ? ' active' : ''}`}
      onClick={() => onClick(item.id)}
    >
      <span>{item.short}</span>
      <strong>{item.label}</strong>
    </button>
  )
}

function Meter({ value }) {
  return (
    <div className="meter">
      <span style={{ width: `${value}%` }} />
    </div>
  )
}

function SnippetCard({ entryId, title, code, onCopy, copiedId }) {
  return (
    <article className="snippet-card">
      <div className="card-head">
        <div>
          <p className="tiny-label">Copy-ready pattern</p>
          <h3>{title}</h3>
        </div>
        <button className="ghost-button" onClick={() => onCopy(entryId, code)}>
          {copiedId === entryId ? 'Copied' : 'Copy'}
        </button>
      </div>

      <pre className="code-block">
        <code>{code}</code>
      </pre>
    </article>
  )
}

function App() {
  const [state, setState] = useState(loadState)
  const [copiedId, setCopiedId] = useState('')

  const todayKey = toDateKey(new Date())
  const deferredSearch = useDeferredValue(state.search.trim().toLowerCase())

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const stationRecords = academyStations.map((station) => {
    const tasks = buildStationTasks(station)
    const completedCount = tasks.filter((task) => state.completed[task.id]).length
    const percent = Math.round((completedCount / tasks.length) * 100)

    return {
      ...station,
      tasks,
      completedCount,
      percent,
      complete: completedCount === tasks.length,
    }
  })

  const sprintRecords = sprintCalendar.map((day) => {
    const tasks = buildSprintTasks(day)
    const completedCount = tasks.filter((task) => state.completed[task.id]).length
    const percent = Math.round((completedCount / tasks.length) * 100)

    return {
      ...day,
      tasks,
      completedCount,
      percent,
      complete: completedCount === tasks.length,
    }
  })

  const allStationTasks = stationRecords.flatMap((station) => station.tasks)
  const allSprintTasks = sprintRecords.flatMap((day) => day.tasks)
  const completedTasks = [...allStationTasks, ...allSprintTasks].filter(
    (task) => state.completed[task.id],
  ).length
  const totalTasks = allStationTasks.length + allSprintTasks.length
  const completedTracks = stationRecords.filter((station) => station.complete).length
  const completedSprintDays = sprintRecords.filter((day) => day.complete).length
  const checkedInToday = state.checkIns.includes(todayKey)
  const streak = computeStreak(state.checkIns, todayKey)
  const xp =
    completedTasks * 28 +
    completedTracks * 80 +
    completedSprintDays * 55 +
    state.checkIns.length * 25
  const readiness = Math.min(
    100,
    Math.round(
      (completedTasks / totalTasks) * 74 +
        Math.min(streak, 14) * 1.6 +
        Math.min(completedSprintDays, 14) * 1.3,
    ),
  )
  const level = Math.max(1, Math.floor(xp / 180) + 1)
  const selectedSession =
    sessionModes.find((mode) => mode.minutes === state.sessionMode) ?? sessionModes[1]
  const activeStation =
    stationRecords.find((station) => station.id === state.selectedStationId) ??
    stationRecords.find((station) => !station.complete) ??
    stationRecords[0]
  const activeSprint =
    sprintRecords.find((day) => day.id === state.selectedSprintId) ??
    sprintRecords.find((day) => !day.complete) ??
    sprintRecords[0]
  const nextStation =
    stationRecords.find((station) => !station.complete) ?? stationRecords.at(-1)
  const nextSprintDay =
    sprintRecords.find((day) => !day.complete) ?? sprintRecords.at(-1)
  const nextTask =
    nextStation?.tasks.find((task) => !state.completed[task.id]) ??
    nextSprintDay?.tasks.find((task) => !state.completed[task.id]) ??
    null
  const question =
    examQuestions[
      ((state.questionIndex % examQuestions.length) + examQuestions.length) %
        examQuestions.length
    ]

  const stationResults = stationRecords.filter((station) =>
    matchesQuery(deferredSearch, [
      station.title,
      station.phase,
      station.mission,
      station.why,
      ...station.checkpoints,
      ...station.builds,
      ...station.traps,
    ]),
  )

  const referenceResults = referenceVault.filter((entry) =>
    matchesQuery(deferredSearch, [
      entry.category,
      entry.title,
      entry.summary,
      ...entry.bullets,
      entry.code,
    ]),
  )

  const questionResults = examQuestions.filter((entry) =>
    matchesQuery(deferredSearch, [entry.q, entry.a]),
  )

  const daysThisWeek = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(new Date(), index - 6)
    const key = toDateKey(date)

    return {
      key,
      active: state.checkIns.includes(key),
      isToday: key === todayKey,
      label: date.toLocaleDateString('en-US', { weekday: 'short' }),
      day: date.toLocaleDateString('en-US', { day: 'numeric' }),
    }
  })

  const currentView = navItems.find((item) => item.id === state.activeView) ?? navItems[0]

  function updateState(nextState) {
    setState((current) => ({
      ...current,
      ...nextState,
    }))
  }

  function toggleTask(taskId) {
    setState((current) => {
      const completed = { ...current.completed }
      const nextValue = !completed[taskId]

      if (nextValue) {
        completed[taskId] = true
      } else {
        delete completed[taskId]
      }

      return {
        ...current,
        completed,
        checkIns:
          nextValue && !current.checkIns.includes(todayKey)
            ? sortDateKeys([...current.checkIns, todayKey])
            : current.checkIns,
      }
    })
  }

  function markStudyDay() {
    if (checkedInToday) {
      return
    }

    setState((current) => ({
      ...current,
      checkIns: sortDateKeys([...current.checkIns, todayKey]),
    }))
  }

  async function copyText(entryId, text) {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        setCopiedId(entryId)
        window.setTimeout(() => {
          setCopiedId((current) => (current === entryId ? '' : current))
        }, 1600)
      }
    } catch {
      setCopiedId('')
    }
  }

  function jumpToView(viewId, stationId) {
    setState((current) => ({
      ...current,
      activeView: viewId,
      selectedStationId: stationId ?? current.selectedStationId,
    }))
  }

  function renderDashboard() {
    return (
      <div className="view-stack">
        <section className="hero-card panel">
          <div className="card-head">
            <div>
              <p className="eyebrow">HasteTrack Academy OS</p>
              <h1>Everything you need before the exam lives in here.</h1>
            </div>
            <div className="hero-actions">
              <button className="primary-button" onClick={markStudyDay} disabled={checkedInToday}>
                {checkedInToday ? 'Checked in today' : 'Start today'}
              </button>
              <button className="ghost-button" onClick={() => jumpToView('academy')}>
                Open learning OS
              </button>
            </div>
          </div>

          <div className="hero-grid">
            <article className="mini-panel">
              <p className="tiny-label">Next critical move</p>
              <h3>{nextTask?.label ?? 'Run a final rehearsal'}</h3>
              <p>
                {nextStation
                  ? `${nextStation.badge} / ${nextStation.title}`
                  : 'You have cleared the tracks. Stay in rehearsal mode.'}
              </p>
            </article>

            <article className="mini-panel">
              <p className="tiny-label">Two-week target</p>
              <h3>{nextSprintDay?.title ?? 'Exam ready'}</h3>
              <p>{nextSprintDay?.deliverable ?? 'Keep the demo smooth and the explanations sharp.'}</p>
            </article>

            <article className="mini-panel">
              <p className="tiny-label">Search coverage</p>
              <h3>
                {referenceResults.length} refs / {stationResults.length} tracks / {questionResults.length} answers
              </h3>
              <p>Use the top search bar as your in-app command finder.</p>
            </article>
          </div>
        </section>

        <section className="stats-row">
          <article className="stat-card panel">
            <p className="tiny-label">Exam readiness</p>
            <strong>{readiness}%</strong>
            <span>Built from sprint progress, completed tasks, and streak health.</span>
          </article>
          <article className="stat-card panel">
            <p className="tiny-label">XP and level</p>
            <strong>{xp} XP</strong>
            <span>Level {level} / built through completed work, not idle reading.</span>
          </article>
          <article className="stat-card panel">
            <p className="tiny-label">Tracks cleared</p>
            <strong>
              {completedTracks}/{stationRecords.length}
            </strong>
            <span>Learning tracks complete.</span>
          </article>
          <article className="stat-card panel">
            <p className="tiny-label">Sprint days cleared</p>
            <strong>
              {completedSprintDays}/{sprintRecords.length}
            </strong>
            <span>Daily sprint objectives complete.</span>
          </article>
        </section>

        <section className="board-grid">
          <article className="panel section-card">
            <div className="card-head">
              <div>
                <p className="eyebrow">Command deck</p>
                <h2>Rules that keep the app finishable</h2>
              </div>
              <button className="ghost-button" onClick={() => jumpToView('project')}>
                Open studio
              </button>
            </div>
            <div className="stack-grid">
              {commandDeck.map((item) => (
                <article key={item.label} className="rule-card">
                  <p className="tiny-label">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </article>

          <article className="panel section-card">
            <div className="card-head">
              <div>
                <p className="eyebrow">Sprint board</p>
                <h2>Fourteen-day survival route</h2>
              </div>
              <button className="ghost-button" onClick={() => jumpToView('exam')}>
                Open arena
              </button>
            </div>
            <div className="sprint-grid">
              {sprintRecords.map((day) => (
                <button
                  key={day.id}
                  className={`sprint-card${day.id === activeSprint.id ? ' active' : ''}`}
                  onClick={() =>
                    updateState({ activeView: 'dashboard', selectedSprintId: day.id })
                  }
                >
                  <div className="card-head compact">
                    <div>
                      <p className="tiny-label">{day.day}</p>
                      <h3>{day.title}</h3>
                    </div>
                    <span className="badge">{day.percent}%</span>
                  </div>
                  <p>{day.deliverable}</p>
                </button>
              ))}
            </div>
          </article>

          <article className="panel section-card">
            <div className="card-head">
              <div>
                <p className="eyebrow">Current day drill</p>
                <h2>
                  {activeSprint.day} / {activeSprint.title}
                </h2>
              </div>
              <button className="ghost-button" onClick={() => jumpToView('academy', nextStation?.id)}>
                Open track
              </button>
            </div>
            <div className="checklist">
              {activeSprint.tasks.map((task) => {
                const checked = Boolean(state.completed[task.id])

                return (
                  <label key={task.id} className={`check-row${checked ? ' done' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span>{task.label}</span>
                  </label>
                )
              })}
            </div>
          </article>
        </section>
      </div>
    )
  }

  function renderAcademy() {
    return (
      <div className="two-column-view">
        <section className="panel side-list">
          <div className="card-head">
            <div>
              <p className="eyebrow">Learning tracks</p>
              <h2>Choose a system, not a scroll</h2>
            </div>
          </div>

          <div className="track-list">
            {stationResults.map((station) => (
              <button
                key={station.id}
                className={`track-button${station.id === activeStation.id ? ' active' : ''}`}
                onClick={() => updateState({ selectedStationId: station.id })}
              >
                <div className="card-head compact">
                  <div>
                    <p className="tiny-label">{station.badge}</p>
                    <h3>{station.title}</h3>
                  </div>
                  <span className="badge">{station.percent}%</span>
                </div>
                <p>{station.phase}</p>
                <Meter value={station.percent} />
              </button>
            ))}
          </div>
        </section>

        <section className="panel main-detail">
          <div className="card-head">
            <div>
              <p className="eyebrow">{activeStation.badge}</p>
              <h2>{activeStation.title}</h2>
              <p className="muted">{activeStation.mission}</p>
            </div>
            <span className="headline-badge">{activeStation.phase}</span>
          </div>

          <div className="detail-grid">
            <article className="content-card">
              <p className="tiny-label">Why this matters</p>
              <h3>Exam value</h3>
              <p>{activeStation.why}</p>
            </article>

            <article className="content-card">
              <p className="tiny-label">Build targets</p>
              <h3>What to finish</h3>
              <ul>
                {activeStation.builds.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="content-card wide">
              <div className="card-head">
                <div>
                  <p className="tiny-label">Track checklist</p>
                  <h3>Clear these before moving on</h3>
                </div>
                <span className="badge">
                  {activeStation.completedCount}/{activeStation.tasks.length}
                </span>
              </div>
              <div className="checklist">
                {activeStation.tasks.map((task) => {
                  const checked = Boolean(state.completed[task.id])

                  return (
                    <label key={task.id} className={`check-row${checked ? ' done' : ''}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTask(task.id)}
                      />
                      <span className="check-copy">
                        <strong>{task.group}</strong>
                        <span>{task.label}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </article>

            <article className="content-card">
              <p className="tiny-label">Watch for</p>
              <h3>Common failure points</h3>
              <ul>
                {activeStation.traps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <SnippetCard
              entryId={`${activeStation.id}-snippet`}
              title={activeStation.snippet.title}
              code={activeStation.snippet.code}
              onCopy={copyText}
              copiedId={copiedId}
            />
          </div>
        </section>
      </div>
    )
  }

  function renderReference() {
    return (
      <div className="view-stack">
        <section className="panel section-card">
          <div className="card-head">
            <div>
              <p className="eyebrow">Reference vault</p>
              <h2>Templates, formulas, and structures ready to steal from yourself</h2>
            </div>
            <span className="headline-badge">{referenceResults.length} results</span>
          </div>

          <div className="reference-grid">
            {referenceResults.map((entry) => (
              <article key={entry.id} className="reference-card">
                <div className="card-head compact">
                  <div>
                    <p className="tiny-label">{entry.category}</p>
                    <h3>{entry.title}</h3>
                  </div>
                  <button
                    className="ghost-button"
                    onClick={() => copyText(entry.id, entry.code)}
                  >
                    {copiedId === entry.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p>{entry.summary}</p>
                <ul>
                  {entry.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <pre className="code-block">
                  <code>{entry.code}</code>
                </pre>
              </article>
            ))}
          </div>
        </section>

        <section className="board-grid">
          {debuggingScenarios.map((item) => (
            <article key={item.title} className="panel section-card">
              <p className="eyebrow">Debugging scenario</p>
              <h2>{item.title}</h2>
              <p className="muted">
                <strong>Symptom:</strong> {item.symptom}
              </p>
              <p>
                <strong>Likely cause:</strong> {item.likelyCause}
              </p>
              <p>
                <strong>Fix:</strong> {item.fix}
              </p>
            </article>
          ))}
        </section>
      </div>
    )
  }

  function renderProject() {
    return (
      <div className="view-stack">
        <section className="panel section-card">
          <div className="card-head">
            <div>
              <p className="eyebrow">Project studio</p>
              <h2>The exact exam blueprint for HasteTrack</h2>
            </div>
          </div>

          <div className="triple-grid">
            <article className="content-card">
              <p className="tiny-label">Must have</p>
              <ul>
                {projectStudio.scope.must.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="content-card">
              <p className="tiny-label">Nice to have</p>
              <ul>
                {projectStudio.scope.nice.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="content-card danger">
              <p className="tiny-label">Cut list</p>
              <ul>
                {projectStudio.scope.cut.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="board-grid">
          <article className="panel section-card">
            <p className="eyebrow">Screens</p>
            <h2>What version one should actually contain</h2>
            <div className="stack-grid">
              {projectStudio.screens.map((screen) => (
                <article key={screen.title} className="content-card">
                  <p className="tiny-label">Screen</p>
                  <h3>{screen.title}</h3>
                  <ul>
                    {screen.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </article>

          <article className="panel section-card">
            <p className="eyebrow">Database shape</p>
            <h2>Supabase table map</h2>
            <div className="table-card">
              <div className="table-head">
                <span>Name</span>
                <span>Type</span>
                <span>Note</span>
              </div>
              {projectStudio.databaseFields.map((field) => (
                <div key={field.name} className="table-row">
                  <span>{field.name}</span>
                  <span>{field.type}</span>
                  <span>{field.note}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="board-grid">
          <article className="panel section-card">
            <div className="card-head">
              <div>
                <p className="eyebrow">Demo flow</p>
                <h2>How to present without rambling</h2>
              </div>
              <button
                className="ghost-button"
                onClick={() => copyText('demo-flow', projectStudio.demoFlow.join('\n'))}
              >
                {copiedId === 'demo-flow' ? 'Copied' : 'Copy flow'}
              </button>
            </div>
            <ol className="number-list">
              {projectStudio.demoFlow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>

          <article className="panel section-card">
            <div className="card-head">
              <div>
                <p className="eyebrow">Live coding</p>
                <h2>CSV plan</h2>
              </div>
            </div>
            <ol className="number-list">
              {projectStudio.liveCoding.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
        </section>
      </div>
    )
  }

  function renderExam() {
    return (
      <div className="view-stack">
        <section className="panel section-card">
          <div className="card-head">
            <div>
              <p className="eyebrow">Exam arena</p>
              <h2>Practice the explanation, not only the code</h2>
            </div>
            <div className="inline-actions">
              <button
                className="ghost-button"
                onClick={() => updateState({ questionIndex: state.questionIndex - 1 })}
              >
                Prev
              </button>
              <button
                className="ghost-button"
                onClick={() => updateState({ questionIndex: state.questionIndex + 1 })}
              >
                Next
              </button>
            </div>
          </div>

          <div className="qa-card">
            <p className="tiny-label">
              Question {((state.questionIndex % examQuestions.length) + examQuestions.length) % examQuestions.length + 1}
              /{examQuestions.length}
            </p>
            <h3>{question.q}</h3>
            <p>{question.a}</p>
          </div>
        </section>

        <section className="board-grid">
          <article className="panel section-card">
            <p className="eyebrow">Question bank</p>
            <h2>All spoken answers in one place</h2>
            <div className="stack-grid">
              {questionResults.map((entry) => (
                <button
                  key={entry.q}
                  className="qa-list-item"
                  onClick={() =>
                    updateState({
                      questionIndex: examQuestions.findIndex(
                        (questionEntry) => questionEntry.q === entry.q,
                      ),
                    })
                  }
                >
                  <p className="tiny-label">Question</p>
                  <h3>{entry.q}</h3>
                  <p>{entry.a}</p>
                </button>
              ))}
            </div>
          </article>

          <article className="panel section-card">
            <p className="eyebrow">Failure rehearsal</p>
            <h2>Debugging stories worth practicing</h2>
            <div className="stack-grid">
              {debuggingScenarios.map((item) => (
                <article key={item.title} className="content-card">
                  <p className="tiny-label">{item.title}</p>
                  <p>
                    <strong>Symptom:</strong> {item.symptom}
                  </p>
                  <p>
                    <strong>Fix:</strong> {item.fix}
                  </p>
                </article>
              ))}
            </div>
          </article>
        </section>
      </div>
    )
  }

  function renderActiveView() {
    switch (state.activeView) {
      case 'academy':
        return renderAcademy()
      case 'reference':
        return renderReference()
      case 'project':
        return renderProject()
      case 'exam':
        return renderExam()
      default:
        return renderDashboard()
    }
  }

  return (
    <main className="academy-shell">
      <aside className="rail left-rail">
        <div className="brand-block panel">
          <p className="eyebrow">HasteTrack Academy</p>
          <h2>Command OS</h2>
          <p className="muted">
            The site is now your academy, blueprint room, vault, and rehearsal deck.
          </p>
        </div>

        <nav className="nav-stack">
          {navItems.map((item) => (
            <NavButton
              key={item.id}
              item={item}
              active={item.id === state.activeView}
              onClick={(viewId) => updateState({ activeView: viewId })}
            />
          ))}
        </nav>

        <section className="panel rail-card">
          <p className="tiny-label">Week streak</p>
          <div className="week-strip">
            {daysThisWeek.map((day) => (
              <div
                key={day.key}
                className={`day-chip${day.active ? ' active' : ''}${day.isToday ? ' today' : ''}`}
              >
                <span>{day.label}</span>
                <strong>{day.day}</strong>
              </div>
            ))}
          </div>
        </section>
      </aside>

      <section className="workspace">
        <header className="workspace-head panel">
          <div>
            <p className="eyebrow">{currentView.label}</p>
            <h2>{currentView.label}</h2>
            <p className="muted">
              Search tracks, reference patterns, database notes, and oral-exam answers.
            </p>
          </div>

          <div className="workspace-tools">
            <label className="search-shell">
              <span className="tiny-label">Search academy</span>
              <input
                type="text"
                value={state.search}
                onChange={(event) => updateState({ search: event.target.value })}
                placeholder="Search loops, JSON, Supabase, CSV, demo..."
              />
            </label>
          </div>
        </header>

        <div className="workspace-body">{renderActiveView()}</div>
      </section>

      <aside className="rail right-rail">
        <section className="panel intel-card">
          <div className="card-head compact">
            <div>
              <p className="tiny-label">Status</p>
              <h3>Exam pulse</h3>
            </div>
            <span className="headline-badge">{readiness}%</span>
          </div>
          <Meter value={readiness} />
          <div className="intel-grid">
            <article>
              <p className="tiny-label">Streak</p>
              <strong>{streak} day{streak === 1 ? '' : 's'}</strong>
            </article>
            <article>
              <p className="tiny-label">Session</p>
              <strong>{selectedSession.minutes} min</strong>
            </article>
            <article>
              <p className="tiny-label">Next track</p>
              <strong>{nextStation?.title ?? 'Rehearsal'}</strong>
            </article>
            <article>
              <p className="tiny-label">Next day</p>
              <strong>{nextSprintDay?.day ?? 'Locked'}</strong>
            </article>
          </div>
        </section>

        <section className="panel rail-card">
          <div className="card-head compact">
            <div>
              <p className="tiny-label">Session mode</p>
              <h3>{selectedSession.label}</h3>
            </div>
          </div>
          <div className="mode-stack">
            {sessionModes.map((mode) => (
              <button
                key={mode.minutes}
                className={`mode-button${mode.minutes === state.sessionMode ? ' active' : ''}`}
                onClick={() => updateState({ sessionMode: mode.minutes })}
              >
                <span>{mode.minutes}m</span>
                <strong>{mode.label}</strong>
              </button>
            ))}
          </div>
          <p className="muted">{selectedSession.detail}</p>
        </section>

        <section className="panel rail-card">
          <div className="card-head compact">
            <div>
              <p className="tiny-label">Today board</p>
              <h3>{activeSprint.day}</h3>
            </div>
            <span className="badge">{activeSprint.percent}%</span>
          </div>
          <p>{activeSprint.title}</p>
          <p className="muted">{activeSprint.deliverable}</p>
          <div className="checklist compact">
            {activeSprint.tasks.map((task) => {
              const checked = Boolean(state.completed[task.id])

              return (
                <label key={task.id} className={`check-row${checked ? ' done' : ''}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span>{task.label}</span>
                </label>
              )
            })}
          </div>
        </section>

        <section className="panel rail-card notes-card">
          <div className="card-head compact">
            <div>
              <p className="tiny-label">War room notes</p>
              <h3>Do not leave the site</h3>
            </div>
          </div>
          <textarea
            value={state.notes}
            onChange={(event) => updateState({ notes: event.target.value })}
          />
        </section>
      </aside>
    </main>
  )
}

export default App
