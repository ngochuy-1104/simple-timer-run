import React, { useEffect, useState } from 'react'
import { loadTimerState, saveTimerState } from './storage'

function formatSeconds(total) {
  const hrs = Math.floor(total / 3600)
  const mins = Math.floor((total % 3600) / 60)
  const secs = total % 60
  const pad = (n) => String(n).padStart(2, '0')
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
  }
  return `${pad(mins)}:${pad(secs)}`
}

export default function TimerScreen({ onReset }) {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  // Load initial state from Storage
  useEffect(() => {
    async function init() {
      const { seconds: storedSeconds, isRunning: storedRunning } =
        await loadTimerState()
      setSeconds(storedSeconds)
      setIsRunning(storedRunning)
    }
    init()
  }, [])

  // Interval to simulate clock
  useEffect(() => {
    if (!isRunning) return

    const id = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(id)
  }, [isRunning])

  // Save state whenever it changes
  useEffect(() => {
    saveTimerState(seconds, isRunning)
  }, [seconds, isRunning])

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    const timestamp = new Date().toLocaleString()
    setSeconds(0)
    setIsRunning(false)
    if (typeof onReset === 'function') {
      onReset(timestamp)
    }
  }

  return (
    <div className="card">
      <h2>Đồng hồ đếm thời gian</h2>
      <div className="timer-display">{formatSeconds(seconds)}</div>
      <div className="buttons-row">
        <button onClick={handleStart} className="btn primary">
          Bắt đầu
        </button>
        <button onClick={handlePause} className="btn warning">
          Tạm dừng
        </button>
        <button onClick={handleReset} className="btn danger">
          Đặt lại (0s)
        </button>
      </div>
      <p className="hint">
      </p>
    </div>
  )
}