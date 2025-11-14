import React from 'react'

export default function HistoryScreen({ history }) {
  return (
    <div className="card">
      <h2>Lịch sử đặt lại</h2>
      {history.length === 0 ? (
        <p>Chưa có lần đặt lại nào.</p>
      ) : (
        <ul className="history-list">
          {history.map((item, index) => (
            <li key={index}>
              <span className="history-index">#{index + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="hint">
        Mỗi lần bạn bấm &quot;Đặt lại&quot;, thời gian hiện tại sẽ được
        lưu lại ở đây.
      </p>
    </div>
  )
}