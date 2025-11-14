import React, { useEffect, useState } from 'react'
import TimerScreen from './TimerScreen'
import HistoryScreen from './HistoryScreen'
import { loadHistory, saveHistory } from './storage'

export default function App() {
  const [tab, setTab] = useState('timer') // 'timer' | 'history'
  const [history, setHistory] = useState([])

  useEffect(() => {
    async function initHistory() {
      const stored = await loadHistory()
      setHistory(stored)
    }
    initHistory()
  }, [])

  useEffect(() => {
    saveHistory(history)
  }, [history])

  const handleReset = (timestamp) => {
    setHistory((prev) => [timestamp, ...prev])
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Simple Timer</h1>
        <p>Ứng Dụng Quản Lý Thời Gian</p>
      </header>

      <nav className="tab-bar">
        <button
          className={tab === 'timer' ? 'tab active' : 'tab'}
          onClick={() => setTab('timer')}
        >
          Đồng hồ
        </button>
        <button
          className={tab === 'history' ? 'tab active' : 'tab'}
          onClick={() => setTab('history')}
        >
          Lịch sử
        </button>
      </nav>

      <main className="app-content">
        {tab === 'timer' ? (
          <TimerScreen onReset={handleReset} />
        ) : (
          <HistoryScreen history={history} />
        )}
      </main>

      <footer className="app-footer">
        <p>SV: &lt;Le Ngoc Huy - 22IT114&gt;</p>
      </footer>
    </div>
  )
}