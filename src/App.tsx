import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CALCULUS_CHAPTERS } from './data/calculus'
import { loadAllModulesWithChapters } from './data/modulesRegistry'
import type { SubjectTrackId } from './data/subjectTracks'
import type { ChapterData, PilotFeedbackItem, UserProgressState } from './types/curriculum'
import { buildPyqCatalog, getTodayDateKey } from './utils/pyqCatalog'
import { buildGlossaryIndex } from './utils/glossaryIndex'
import { PyqMasterSheet } from './components/PyqMasterSheet'
import { PyqWorkspace } from './components/PyqWorkspace'
import { LeanGuideView } from './components/LeanGuideView'
import { DeepDiveGlossaryView } from './components/DeepDiveGlossaryView'
import { ScoreboardPlanView } from './components/ScoreboardPlanView'
import { VaultAndArsenalView } from './components/VaultAndArsenalView'
import { GateCalculator } from './components/GateCalculator'
import { FeedbackModal } from './components/FeedbackDrawer'
import { SyncModal, type SyncStatus } from './components/SyncModal'
import { STUDY_THEMES, type StudyThemeId } from './themes/studyThemes'
import {
  loadSyncConfig,
  saveSyncConfig,
  clearSyncConfig,
  connectWithGithubToken,
  pullProgressFromGist,
  pushProgressToGist,
  mergeSyncedProgress,
  type CloudSyncConfig,
  type SyncedPayload,
} from './utils/cloudSync'
import {
  ListChecks,
  Target,
  BookOpen,
  Flame,
  Bookmark,
  Calculator,
  Palette,
  Cloud,
  Check,
  GraduationCap,
  Loader2,
} from 'lucide-react'

const EMPTY_PROGRESS: UserProgressState = {
  completedConcepts: {},
  completedChapters: {},
  questionAttempts: {},
  bookmarkedQuestions: {},
  questionNotes: {},
  chapterConfidence: {},
  completedPlanModules: {},
  chapterCardCursor: {},
  dailyLog: {},
}

const LOCAL_PROGRESS_KEY = 'gate_da_2027_pyq_progress'
const LOCAL_FEEDBACK_KEY = 'gate_da_2027_pyq_feedback'
const THEME_STORAGE_KEY = 'gate_da_2027_study_theme'

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sheet' | 'lean' | 'glossary' | 'plan' | 'vault'>('sheet')
  const [glossaryInitialSearch, setGlossaryInitialSearch] = useState('')
  const [phase, setPhase] = useState<1 | 2>(1)
  const [selectedSubject, setSelectedSubject] = useState<SubjectTrackId | 'all'>('all')
  const [openPyq, setOpenPyq] = useState<{
    chapterId: string
    questionId: string
    phase: 1 | 2
  } | null>(null)

  const [chaptersById, setChaptersById] = useState<Record<string, ChapterData>>(() => {
    const initial: Record<string, ChapterData> = {}
    for (const ch of CALCULUS_CHAPTERS) initial[ch.id] = ch
    return initial
  })
  const [loadingAll, setLoadingAll] = useState(true)

  const [progress, setProgress] = useState<UserProgressState>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_PROGRESS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserProgressState>
        return { ...EMPTY_PROGRESS, ...parsed }
      }
    } catch {
      // ignore storage errors
    }
    return EMPTY_PROGRESS
  })

  const [feedbackItems, setFeedbackItems] = useState<PilotFeedbackItem[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_FEEDBACK_KEY)
      if (raw) return JSON.parse(raw) as PilotFeedbackItem[]
    } catch {
      // ignore
    }
    return []
  })

  const [calcOpen, setCalcOpen] = useState(false)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [syncOpen, setSyncOpen] = useState(false)
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [feedbackCtx, setFeedbackCtx] = useState<{
    contextType: PilotFeedbackItem['contextType']
    contextTitle: string
  }>({
    contextType: 'general',
    contextTitle: 'GATE DA 2027 PYQ-First Studio',
  })

  // Cloud Sync state
  const [syncConfig, setSyncConfig] = useState<CloudSyncConfig | null>(() => loadSyncConfig())
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() =>
    loadSyncConfig() ? 'synced' : 'local'
  )
  const [syncError, setSyncError] = useState<string | null>(null)
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null)
  const [syncToast, setSyncToast] = useState<string | null>(null)

  const [studyTheme, setStudyTheme] = useState<StudyThemeId>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as StudyThemeId | null
    return STUDY_THEMES.some((t) => t.id === saved) && saved ? saved : 'copper-paper'
  })

  const themeMenuRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(progress)
  progressRef.current = progress
  const feedbackRef = useRef(feedbackItems)
  feedbackRef.current = feedbackItems
  const syncConfigRef = useRef(syncConfig)
  syncConfigRef.current = syncConfig
  const pushTimerRef = useRef<number | null>(null)
  const pendingPushRef = useRef<SyncedPayload | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const autoResumedRef = useRef(false)

  const showToast = useCallback((msg: string) => {
    setSyncToast(msg)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setSyncToast(null), 3200)
  }, [])

  // Apply study theme (same exact color scheme & themes as backup studio)
  useEffect(() => {
    document.documentElement.setAttribute('data-study-theme', studyTheme)
    document.documentElement.classList.add('dark')
    localStorage.setItem(THEME_STORAGE_KEY, studyTheme)
  }, [studyTheme])

  // Close theme menu on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false)
      }
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [])

  // Load all 52 chapters cleanly in background right on mount so the Master Sheet is complete
  useEffect(() => {
    let cancelled = false
    loadAllModulesWithChapters()
      .then((all) => {
        if (cancelled) return
        const next: Record<string, ChapterData> = {}
        for (const item of all) {
          for (const ch of item.chapters) {
            next[ch.id] = ch
          }
        }
        setChaptersById(next)
      })
      .finally(() => {
        if (!cancelled) setLoadingAll(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const catalog = useMemo(() => buildPyqCatalog(chaptersById), [chaptersById])
  const glossaryIndex = useMemo(
    () => buildGlossaryIndex(catalog.allChaptersOrdered),
    [catalog.allChaptersOrdered]
  )

  // Persist locally & schedule debounced private GitHub Gist sync
  const persistProgress = useCallback((next: UserProgressState, immediate = false) => {
    const stamped: UserProgressState = {
      ...next,
      updatedAt: new Date().toISOString(),
    }
    progressRef.current = stamped
    setProgress(stamped)
    try {
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(stamped))
    } catch {
      // ignore quota errors
    }

    const cfg = syncConfigRef.current
    if (!cfg) return

    const payload: SyncedPayload = {
      version: 1,
      updatedAt: stamped.updatedAt!,
      progress: stamped,
      feedbackItems: feedbackRef.current,
    }
    pendingPushRef.current = payload
    setSyncStatus('syncing')

    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current)
    const runPush = async () => {
      try {
        await pushProgressToGist(cfg.token, cfg.gistId, payload)
        pendingPushRef.current = null
        setSyncStatus('synced')
        setSyncError(null)
        setLastSyncedAt(new Date().toISOString())
      } catch (err: unknown) {
        setSyncStatus('error')
        setSyncError(err instanceof Error ? err.message : 'Sync push failed')
      }
    }

    if (immediate) {
      void runPush()
    } else {
      pushTimerRef.current = window.setTimeout(runPush, 1200)
    }
  }, [])

  // Flush pending push on pagehide / visibilitychange so switching devices never loses position
  useEffect(() => {
    const flushPending = () => {
      const cfg = syncConfigRef.current
      const pending = pendingPushRef.current
      if (!cfg || !pending) return
      pendingPushRef.current = null
      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current)
      void pushProgressToGist(cfg.token, cfg.gistId, pending, true).catch(() => {})
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushPending()
    }
    window.addEventListener('pagehide', flushPending)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pagehide', flushPending)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  // Pull from cloud gist on initial load + when returning to tab
  const pullFromCloud = useCallback(
    async (silent = true) => {
      const cfg = syncConfigRef.current
      if (!cfg) return
      setSyncStatus('syncing')
      try {
        const remote = await pullProgressFromGist(cfg.token, cfg.gistId)
        if (remote?.progress) {
          const { merged, adoptedRemote } = mergeSyncedProgress(
            progressRef.current,
            remote.progress
          )
          progressRef.current = merged
          setProgress(merged)
          localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(merged))
          if (adoptedRemote && merged.lastVisitedPyqId && merged.lastVisitedChapterId) {
            if (merged.lastVisitedPhase) setPhase(merged.lastVisitedPhase)
            if (merged.lastViewMode === 'pyq-workspace') {
              setOpenPyq({
                chapterId: merged.lastVisitedChapterId,
                questionId: merged.lastVisitedPyqId,
                phase: merged.lastVisitedPhase || 1,
              })
              setActiveTab('sheet')
            }
            if (!silent) showToast('Synced latest progress from cloud')
          }
        }
        setSyncStatus('synced')
        setSyncError(null)
        setLastSyncedAt(new Date().toISOString())
      } catch (err: unknown) {
        setSyncStatus('error')
        setSyncError(err instanceof Error ? err.message : 'Cloud pull failed')
      }
    },
    [showToast]
  )

  useEffect(() => {
    if (syncConfig) {
      void pullFromCloud(true)
    }
  }, [syncConfig, pullFromCloud])

  // Auto-resume exact PYQ if the user closed mid-workspace
  useEffect(() => {
    if (autoResumedRef.current || loadingAll) return
    autoResumedRef.current = true
    const p = progressRef.current
    if (
      p.lastViewMode === 'pyq-workspace' &&
      p.lastVisitedChapterId &&
      p.lastVisitedPyqId &&
      chaptersById[p.lastVisitedChapterId]
    ) {
      setPhase(p.lastVisitedPhase || 1)
      setOpenPyq({
        chapterId: p.lastVisitedChapterId,
        questionId: p.lastVisitedPyqId,
        phase: p.lastVisitedPhase || 1,
      })
    }
  }, [loadingAll, chaptersById])

  // Handlers
  const handleOpenPyq = useCallback(
    (chapterId: string, questionId: string, targetPhase: 1 | 2) => {
      setActiveTab('sheet')
      setPhase(targetPhase)
      setOpenPyq({ chapterId, questionId, phase: targetPhase })
      persistProgress({
        ...progressRef.current,
        lastVisitedChapterId: chapterId,
        lastVisitedPyqId: questionId,
        lastVisitedPhase: targetPhase,
        lastViewMode: 'pyq-workspace',
      })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [persistProgress]
  )

  const handleCloseWorkspace = useCallback(() => {
    setOpenPyq(null)
    persistProgress({
      ...progressRef.current,
      lastViewMode: 'pyq-sheet',
    })
  }, [persistProgress])

  const handleRecordAttempt = useCallback(
    (questionId: string, correct: boolean, userAnswer: string) => {
      const cur = progressRef.current
      const prevAttempt = cur.questionAttempts[questionId]
      const todayKey = getTodayDateKey()
      const prevDay = cur.dailyLog?.[todayKey] || {
        pyqsSolved: 0,
        pyqsAttempted: 0,
        conceptsMastered: 0,
        sprintsCompleted: 0,
        gymDay: true,
        checklist: {},
      }
      const newlySolved = correct && !prevAttempt?.correct ? 1 : 0

      persistProgress({
        ...cur,
        questionAttempts: {
          ...cur.questionAttempts,
          [questionId]: {
            correct,
            userAnswer,
            attempts: (prevAttempt?.attempts || 0) + 1,
            lastAttemptAt: new Date().toISOString(),
          },
        },
        dailyLog: {
          ...(cur.dailyLog || {}),
          [todayKey]: {
            ...prevDay,
            pyqsAttempted: prevDay.pyqsAttempted + 1,
            pyqsSolved: prevDay.pyqsSolved + newlySolved,
          },
        },
      })
    },
    [persistProgress]
  )

  const handleToggleConcept = useCallback(
    (conceptId: string) => {
      const cur = progressRef.current
      const nextVal = !cur.completedConcepts[conceptId]
      const todayKey = getTodayDateKey()
      const prevDay = cur.dailyLog?.[todayKey] || {
        pyqsSolved: 0,
        pyqsAttempted: 0,
        conceptsMastered: 0,
        sprintsCompleted: 0,
        gymDay: true,
        checklist: {},
      }

      persistProgress({
        ...cur,
        completedConcepts: {
          ...cur.completedConcepts,
          [conceptId]: nextVal,
        },
        dailyLog: {
          ...(cur.dailyLog || {}),
          [todayKey]: {
            ...prevDay,
            conceptsMastered: Math.max(0, prevDay.conceptsMastered + (nextVal ? 1 : -1)),
          },
        },
      })
    },
    [persistProgress]
  )

  const handleToggleBookmark = useCallback(
    (questionId: string) => {
      const cur = progressRef.current
      persistProgress({
        ...cur,
        bookmarkedQuestions: {
          ...cur.bookmarkedQuestions,
          [questionId]: !cur.bookmarkedQuestions[questionId],
        },
      })
    },
    [persistProgress]
  )

  const handleSaveNote = useCallback(
    (questionId: string, note: string) => {
      const cur = progressRef.current
      persistProgress({
        ...cur,
        questionNotes: {
          ...cur.questionNotes,
          [questionId]: note.trim(),
        },
      })
      showToast('Note saved')
    },
    [persistProgress, showToast]
  )

  const handleCompleteSprint = useCallback(() => {
    const cur = progressRef.current
    const todayKey = getTodayDateKey()
    const prevDay = cur.dailyLog?.[todayKey] || {
      pyqsSolved: 0,
      pyqsAttempted: 0,
      conceptsMastered: 0,
      sprintsCompleted: 0,
      gymDay: true,
      checklist: {},
    }
    persistProgress({
      ...cur,
      dailyLog: {
        ...(cur.dailyLog || {}),
        [todayKey]: {
          ...prevDay,
          sprintsCompleted: prevDay.sprintsCompleted + 1,
        },
      },
    })
    showToast('Sprint logged to today’s scoreboard!')
  }, [persistProgress, showToast])

  const handleToggleGymDay = useCallback(() => {
    const cur = progressRef.current
    const todayKey = getTodayDateKey()
    const prevDay = cur.dailyLog?.[todayKey] || {
      pyqsSolved: 0,
      pyqsAttempted: 0,
      conceptsMastered: 0,
      sprintsCompleted: 0,
      gymDay: true,
      checklist: {},
    }
    persistProgress({
      ...cur,
      dailyLog: {
        ...(cur.dailyLog || {}),
        [todayKey]: {
          ...prevDay,
          gymDay: prevDay.gymDay === false,
        },
      },
    })
  }, [persistProgress])

  const handleToggleDailyCheck = useCallback(
    (checkId: string) => {
      const cur = progressRef.current
      const todayKey = getTodayDateKey()
      const prevDay = cur.dailyLog?.[todayKey] || {
        pyqsSolved: 0,
        pyqsAttempted: 0,
        conceptsMastered: 0,
        sprintsCompleted: 0,
        gymDay: true,
        checklist: {},
      }
      persistProgress({
        ...cur,
        dailyLog: {
          ...(cur.dailyLog || {}),
          [todayKey]: {
            ...prevDay,
            checklist: {
              ...(prevDay.checklist || {}),
              [checkId]: !prevDay.checklist?.[checkId],
            },
          },
        },
      })
    },
    [persistProgress]
  )

  const handleConnectToken = async (token: string) => {
    const initial: SyncedPayload = {
      version: 1,
      updatedAt: progressRef.current.updatedAt || new Date().toISOString(),
      progress: progressRef.current,
      feedbackItems: feedbackRef.current,
    }
    const { config, remotePayload } = await connectWithGithubToken(token, initial)
    saveSyncConfig(config)
    setSyncConfig(config)
    syncConfigRef.current = config
    if (remotePayload?.progress) {
      const { merged } = mergeSyncedProgress(progressRef.current, remotePayload.progress)
      progressRef.current = merged
      setProgress(merged)
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(merged))
    }
    setSyncStatus('synced')
    setSyncError(null)
    setLastSyncedAt(new Date().toISOString())
    showToast('Cloud sync connected!')
  }

  const handleDisconnectSync = () => {
    clearSyncConfig()
    setSyncConfig(null)
    syncConfigRef.current = null
    setSyncStatus('local')
    setSyncError(null)
    showToast('Cloud sync disconnected (local progress kept)')
  }

  const handleAddFeedback = (item: Omit<PilotFeedbackItem, 'id' | 'createdAt'>) => {
    const created: PilotFeedbackItem = {
      ...item,
      id: `fb-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    const next = [created, ...feedbackRef.current]
    feedbackRef.current = next
    setFeedbackItems(next)
    localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify(next))
    persistProgress(progressRef.current)
  }

  const handleDeleteFeedback = (id: string) => {
    const next = feedbackRef.current.filter((item) => item.id !== id)
    feedbackRef.current = next
    setFeedbackItems(next)
    localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify(next))
    persistProgress(progressRef.current)
  }

  const handleExportJson = () => {
    const payload: SyncedPayload = {
      version: 1,
      updatedAt: progressRef.current.updatedAt || new Date().toISOString(),
      progress: progressRef.current,
      feedbackItems: feedbackRef.current,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `gate-da-2027-pyq-progress-${getTodayDateKey()}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Progress exported as JSON')
  }

  const handleImportJson = (fileText: string) => {
    try {
      const parsed = JSON.parse(fileText) as Partial<SyncedPayload> & Partial<UserProgressState>
      const importedProgress: UserProgressState = parsed.progress
        ? { ...EMPTY_PROGRESS, ...parsed.progress }
        : { ...EMPTY_PROGRESS, ...parsed }
      const { merged } = mergeSyncedProgress(progressRef.current, importedProgress)
      persistProgress(merged, true)
      showToast('Progress imported & merged!')
    } catch {
      showToast('Could not parse JSON backup file')
    }
  }

  // Compute resume target for Master Sheet
  const resumeTarget = useMemo(() => {
    if (progress.lastVisitedChapterId && progress.lastVisitedPyqId) {
      const ch = chaptersById[progress.lastVisitedChapterId]
      const q = ch?.questions.find((item) => item.id === progress.lastVisitedPyqId)
      if (ch && q) {
        return {
          chapterId: ch.id,
          questionId: q.id,
          phase: progress.lastVisitedPhase || (q.tier === 'pyq' ? 1 : 2),
          label: q.sourceLabel,
          chapterTitle: ch.title,
        }
      }
    }
    const firstEntry = catalog.phase1Entries[0]
    const firstQ = firstEntry?.anchorQuestions[0]
    if (!firstEntry || !firstQ) return null
    return {
      chapterId: firstEntry.chapter.id,
      questionId: firstQ.id,
      phase: 1 as const,
      label: firstQ.sourceLabel,
      chapterTitle: firstEntry.chapter.title,
    }
  }, [progress, chaptersById, catalog.phase1Entries])

  // Resolve active workspace entry
  const activeWorkspace = useMemo(() => {
    if (!openPyq) return null
    const list = openPyq.phase === 1 ? catalog.phase1Entries : catalog.phase2Entries
    const entry = list.find((e) => e.chapter.id === openPyq.chapterId)
    const fallbackEntry =
      entry ||
      catalog.phase1Entries.find((e) => e.chapter.id === openPyq.chapterId) ||
      catalog.phase2Entries.find((e) => e.chapter.id === openPyq.chapterId)
    if (!fallbackEntry) return null
    const question =
      fallbackEntry.chapter.questions.find((q) => q.id === openPyq.questionId) ||
      fallbackEntry.anchorQuestions[0]
    if (!question) return null
    const topicQuestions = fallbackEntry.anchorQuestions.some((q) => q.id === question.id)
      ? fallbackEntry.anchorQuestions
      : [question, ...fallbackEntry.anchorQuestions]
    return { entry: fallbackEntry, question, topicQuestions }
  }, [openPyq, catalog])

  const handleNextUnsolved = useCallback(() => {
    const entries = phase === 1 ? catalog.phase1Entries : catalog.phase2Entries
    for (const e of entries) {
      for (const q of e.anchorQuestions) {
        if (q.id === openPyq?.questionId) continue
        if (!progressRef.current.questionAttempts[q.id]?.correct) {
          handleOpenPyq(e.chapter.id, q.id, phase)
          return
        }
      }
    }
    handleCloseWorkspace()
  }, [phase, catalog, openPyq, handleOpenPyq, handleCloseWorkspace])

  const activeThemeMeta = STUDY_THEMES.find((t) => t.id === studyTheme) || STUDY_THEMES[0]

  return (
    <div className="min-h-screen s-canvas flex flex-col">
      {/* Sticky Top Header (Exact same palette & feel as previous studio) */}
      <header className="sticky top-0 z-30 border-b s-header backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 relative">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('sheet')
              setOpenPyq(null)
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-on)' }}
            >
              <GraduationCap className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold s-text-primary leading-tight truncate">
                GATE DA 2027
              </div>
              <div className="text-[10px] sm:text-[11px] s-text-muted truncate">
                PYQ-First Mastery Studio
              </div>
            </div>
          </button>

          {/* 5 Core Navigation Tabs */}
          <nav className="flex items-center gap-0.5 sm:gap-1 p-1 rounded-xl border s-surface">
            {(
              [
                ['sheet', 'PYQ Sheet', ListChecks],
                ['lean', 'Lean Guide', Target],
                ['glossary', 'Glossary', BookOpen],
                ['plan', 'Plan', Flame],
                ['vault', 'Vault', Bookmark],
              ] as const
            ).map(([id, label, Icon]) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => {
                    setActiveTab(id)
                    if (id !== 'sheet') setOpenPyq(null)
                    if (id === 'glossary') setGlossaryInitialSearch('')
                  }}
                  className={`px-1.5 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                    active ? 's-btn-primary' : 's-text-secondary hover:s-text-primary'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden md:inline">{label}</span>
                </button>
              )
            })}
          </nav>

          {/* Compact Utilities */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSyncOpen(true)}
              title="Cross-Device Cloud Sync"
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                syncStatus === 'synced'
                  ? 's-pill-ok'
                  : syncStatus === 'error'
                    ? 's-pill-bad'
                    : 's-btn-ghost'
              }`}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {syncStatus === 'synced'
                  ? 'Synced'
                  : syncStatus === 'syncing'
                    ? 'Syncing'
                    : 'Sync'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCalcOpen((c) => !c)}
              title="GATE Virtual Calculator"
              className={`p-2 rounded-xl border cursor-pointer transition ${
                calcOpen ? 's-pill-accent' : 's-btn-ghost'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
            </button>

            {/* Theme Switcher */}
            <div ref={themeMenuRef} className="sm:relative">
              <button
                type="button"
                onClick={() => setThemeMenuOpen((o) => !o)}
                title={`Theme: ${activeThemeMeta.name}`}
                className="p-2 rounded-xl border s-btn-ghost cursor-pointer transition"
              >
                <Palette className="w-3.5 h-3.5" />
              </button>

              {themeMenuOpen && (
                <div className="absolute right-3 sm:right-0 top-full mt-2 w-60 rounded-2xl border s-elevated p-2 shadow-2xl z-50 space-y-1">
                  <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider s-text-muted">
                    Study Color Theme
                  </div>
                  {STUDY_THEMES.map((t) => {
                    const active = t.id === studyTheme
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setStudyTheme(t.id)
                          setThemeMenuOpen(false)
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 cursor-pointer transition ${
                          active ? 's-pill-accent' : 'hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-3.5 h-3.5 rounded-full border shrink-0"
                            style={{
                              backgroundColor: t.swatchAccent,
                              borderColor: t.swatchSecondary,
                            }}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold s-text-primary truncate">
                              {t.name}
                            </div>
                            <div className="text-[10px] s-text-muted truncate">{t.subtitle}</div>
                          </div>
                        </div>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full px-3 sm:px-5 py-5 sm:py-6">
        {loadingAll && Object.keys(chaptersById).length <= 6 && (
          <div className="max-w-5xl mx-auto mb-4 px-4 py-2.5 rounded-xl border s-surface text-xs s-text-muted inline-flex items-center gap-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" style={{ color: 'var(--accent)' }} />
            <span>Loading all 52 syllabus topics &amp; 173 real GATE DA PYQs...</span>
          </div>
        )}

        {activeTab === 'sheet' &&
          (activeWorkspace ? (
            <PyqWorkspace
              chapter={activeWorkspace.entry.chapter}
              track={activeWorkspace.entry.track}
              trackChapterNumber={activeWorkspace.entry.trackChapterNumber}
              phase={openPyq?.phase || 1}
              question={activeWorkspace.question}
              topicQuestions={activeWorkspace.topicQuestions}
              glossaryIndex={glossaryIndex}
              progress={progress}
              onBack={handleCloseWorkspace}
              onSelectQuestion={handleOpenPyq}
              onNextUnsolved={handleNextUnsolved}
              onOpenFullGlossary={(searchTerm) => {
                setGlossaryInitialSearch(searchTerm || '')
                setOpenPyq(null)
                setActiveTab('glossary')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              onRecordAttempt={handleRecordAttempt}
              onToggleBookmark={handleToggleBookmark}
              onSaveNote={handleSaveNote}
              onToggleConcept={handleToggleConcept}
              onOpenFeedback={(ctx) => {
                setFeedbackCtx(ctx)
                setFeedbackOpen(true)
              }}
            />
          ) : (
            <PyqMasterSheet
              phase={phase}
              onChangePhase={setPhase}
              selectedSubject={selectedSubject}
              onChangeSubject={setSelectedSubject}
              phase1Entries={catalog.phase1Entries}
              phase2Entries={catalog.phase2Entries}
              totals={catalog.totals}
              progress={progress}
              onOpenPyq={handleOpenPyq}
              onToggleConcept={handleToggleConcept}
              resumeTarget={resumeTarget}
            />
          ))}

        {activeTab === 'lean' && <LeanGuideView />}

        {activeTab === 'glossary' && (
          <DeepDiveGlossaryView
            glossaryIndex={glossaryIndex}
            initialSearch={glossaryInitialSearch}
          />
        )}

        {activeTab === 'plan' && (
          <ScoreboardPlanView
            phase1Entries={catalog.phase1Entries}
            phase2Entries={catalog.phase2Entries}
            progress={progress}
            onCompleteSprint={handleCompleteSprint}
            onToggleGymDay={handleToggleGymDay}
            onToggleDailyCheck={handleToggleDailyCheck}
            onJumpToSheet={(targetPhase, subjectId) => {
              setPhase(targetPhase)
              setSelectedSubject(subjectId || 'all')
              setOpenPyq(null)
              setActiveTab('sheet')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        )}

        {activeTab === 'vault' && (
          <VaultAndArsenalView
            allChaptersOrdered={catalog.allChaptersOrdered}
            progress={progress}
            onOpenPyq={handleOpenPyq}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      </main>

      {/* Modals & Utilities */}
      <GateCalculator isOpen={calcOpen} onClose={() => setCalcOpen(false)} />

      <FeedbackModal
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        initialContext={feedbackCtx}
        feedbackItems={feedbackItems}
        onAddFeedback={handleAddFeedback}
        onDeleteFeedback={handleDeleteFeedback}
      />

      <SyncModal
        isOpen={syncOpen}
        onClose={() => setSyncOpen(false)}
        syncConfig={syncConfig}
        syncStatus={syncStatus}
        syncError={syncError}
        lastSyncedAt={lastSyncedAt}
        onConnectToken={handleConnectToken}
        onSyncNow={() => pullFromCloud(false)}
        onDisconnect={handleDisconnectSync}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

      {syncToast && (
        <div className="fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded-xl border s-elevated text-xs font-semibold s-text-primary shadow-xl">
          {syncToast}
        </div>
      )}
    </div>
  )
}

export default App
