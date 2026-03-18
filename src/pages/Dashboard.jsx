import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { mood, appointments } from '../api'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const { user } = useAuth()
  const [entries, setEntries] = useState([])
  const [upcoming, setUpcoming] = useState([])

  useEffect(() => {
    mood.list().then((r) => setEntries(r.entries || [])).catch(() => {})
    appointments.list().then((r) => {
      const list = (r.appointments || []).filter((a) => a.status === 'scheduled')
      const sorted = list.sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at))
      setUpcoming(sorted.slice(0, 3))
    }).catch(() => {})
  }, [])

  return (
    <div className={styles.page}>
      <h1 className={styles.welcome}>Welcome, {user?.full_name?.split(' ')[0] || 'there'}</h1>
      <p className={styles.intro}>
        Track your mood, understand your emotions, and reach out to HerMind Room when you need support.
      </p>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2>Quick actions</h2>
          <Link to="/mood" className={styles.action}> Log how I feel</Link>
          <Link to="/appointments" className={styles.action}> Book HerMind Room</Link>
          <Link to="/community" className={styles.action}> My campus community</Link>
        </section>
        <section className={styles.card}>
          <h2>Recent mood</h2>
          {entries.length === 0 ? (
            <p className={styles.muted}>No entries yet. <Link to="/mood">Add your first mood</Link>.</p>
          ) : (
            <ul className={styles.entryList}>
              {entries.slice(0, 5).map((e) => (
                <li key={e.id}>
                  <span className={styles[`risk_${e.risk_level}`] || styles.risk_low}>{e.risk_level}</span>
                  {e.text_content ? e.text_content.slice(0, 60) + (e.text_content.length > 60 ? '…' : '') : `Face: ${e.face_emotion || '—'}`}
                  <span className={styles.date}>{e.created_at ? new Date(e.created_at).toLocaleDateString() : ''}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className={styles.card}>
          <h2>Upcoming appointments</h2>
          {upcoming.length === 0 ? (
            <p className={styles.muted}>No appointments. <Link to="/appointments">Book a visit</Link> to the HerMind Room.</p>
          ) : (
            <ul className={styles.aptList}>
              {upcoming.map((a) => (
                <li key={a.id}>
                  <strong>{a.campus_name}</strong>
                  <span>{new Date(a.scheduled_at).toLocaleString()}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
