import React, { useState, useEffect, useRef } from 'react'
import { mood } from '../api'
import styles from './Mood.module.css'

export default function Mood() {
  const [text, setText] = useState('')
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [faceLoading, setFaceLoading] = useState(false)
  const fileRef = useRef(null)

  const loadEntries = () => {
    mood.list().then((r) => setEntries(r.entries || [])).catch(() => {})
  }

  useEffect(() => loadEntries(), [])

  const handleTextSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setMessage(null)
    setLoading(true)
    try {
      const res = await mood.add(text.trim())
      setText('')
      setEntries((prev) => [res.entry, ...prev])
      if (res.recommendation) setMessage({ type: 'recommend', text: res.recommendation })
      else setMessage({ type: 'ok', text: 'Mood recorded. Take care of yourself.' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleFaceSubmit = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setMessage(null)
    setFaceLoading(true)
    try {
      const res = await mood.addFace(file)
      setEntries((prev) => [res.entry, ...prev])
      if (res.recommendation) setMessage({ type: 'recommend', text: res.recommendation })
      else setMessage({ type: 'ok', text: `Emotion detected: ${res.emotion || '—'}. Recorded.` })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setFaceLoading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Mood tracking</h1>
      <p className={styles.subtitle}>
        Write how you feel or use face emotion check. Your data is private and used only to support you.
      </p>

      {message && (
        <div className={message.type === 'error' ? styles.error : styles.message}>
          {message.text}
        </div>
      )}

      <section className={styles.card}>
        <h2>How are you feeling?</h2>
        <form onSubmit={handleTextSubmit}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a few words about how you feel today..."
            rows={4}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>{loading ? 'Analyzing…' : 'Save & analyze'}</button>
        </form>
      </section>

      <section className={styles.card}>
        <h2>Or check with your face</h2>
        <p className={styles.muted}>Upload a photo of your face for emotion recognition (optional).</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="user"
          onChange={handleFaceSubmit}
          disabled={faceLoading}
          className={styles.fileInput}
        />
        <button type="button" onClick={() => fileRef.current?.click()} disabled={faceLoading} className={styles.secondaryBtn}>
          {faceLoading ? 'Analyzing…' : 'Choose photo'}
        </button>
      </section>

      <section className={styles.card}>
        <h2>Recent entries</h2>
        {entries.length === 0 ? (
          <p className={styles.muted}>No entries yet.</p>
        ) : (
          <ul className={styles.list}>
            {entries.map((e) => (
              <li key={e.id}>
                <span className={styles[`risk_${e.risk_level}`] || styles.risk_low}>{e.risk_level}</span>
                {e.text_content ? (
                  <span>{e.text_content}</span>
                ) : (
                  <span>Face: <strong>{e.face_emotion || '—'}</strong></span>
                )}
                {e.sentiment_label && <span className={styles.sentiment}>{e.sentiment_label}</span>}
                <span className={styles.date}>{e.created_at ? new Date(e.created_at).toLocaleString() : ''}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
