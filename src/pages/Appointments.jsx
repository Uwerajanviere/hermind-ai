import React, { useState, useEffect } from 'react'
import { appointments, campuses } from '../api'
import styles from './Appointments.module.css'

export default function Appointments() {
  const [list, setList] = useState([])
  const [campusList, setCampusList] = useState([])
  const [campus_id, setCampusId] = useState('')
  const [scheduled_at, setScheduledAt] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    appointments.list().then((r) => setList(r.appointments || [])).catch(() => {})
    campuses().then((r) => setCampusList(r.campuses || [])).catch(() => {})
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!campus_id || !scheduled_at) {
      setMessage({ type: 'error', text: 'Please select a campus and date/time.' })
      return
    }
    setMessage(null)
    setLoading(true)
    try {
      const dt = new Date(scheduled_at)
      const iso = dt.toISOString()
      await appointments.create(parseInt(campus_id, 10), iso, notes || undefined)
      setCampusId('')
      setScheduledAt('')
      setNotes('')
      appointments.list().then((r) => setList(r.appointments || []))
      setMessage({ type: 'ok', text: 'Appointment booked. You will meet a specialist at the HerMind Room.' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setLoading(false)
    }
  }

  const minDateTime = () => {
    const d = new Date()
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
    return d.toISOString().slice(0, 16)
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>HerMind Room appointments</h1>
      <p className={styles.subtitle}>
        Book a visit to the HerMind Room at your campus to talk with a mental health specialist.
      </p>

      {message && (
        <div className={message.type === 'error' ? styles.error : styles.message}>
          {message.text}
        </div>
      )}

      <section className={styles.card}>
        <h2>Book an appointment</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Campus (HerMind Room location)
            <select value={campus_id} onChange={(e) => setCampusId(e.target.value)} required>
              <option value="">Select campus</option>
              {campusList.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
          <label>
            Date & time
            <input type="datetime-local" value={scheduled_at} onChange={(e) => setScheduledAt(e.target.value)} min={minDateTime()} required />
          </label>
          <label>
            Notes (optional)
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Anything you'd like the specialist to know..." />
          </label>
          <button type="submit" disabled={loading}>{loading ? 'Booking…' : 'Book appointment'}</button>
        </form>
      </section>

      <section className={styles.card}>
        <h2>Your appointments</h2>
        {list.length === 0 ? (
          <p className={styles.muted}>No appointments yet.</p>
        ) : (
          <ul className={styles.list}>
            {list.map((a) => (
              <li key={a.id}>
                <strong>{a.campus_name}</strong>
                <span>{new Date(a.scheduled_at).toLocaleString()}</span>
                <span className={styles.status}>{a.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
