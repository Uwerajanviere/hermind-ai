import React from 'react'
import { useAuth } from '../context/AuthContext'
import styles from './Community.module.css'

export default function Community() {
  const { user } = useAuth()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Campus community</h1>
      <p className={styles.subtitle}>
        HerMind communities are safe, supportive spaces for female students on your campus.
      </p>
      <section className={styles.card}>
        <h2>Your community</h2>
        {user?.campus_name ? (
          <p>You're part of <strong>{user.campus_name}</strong>. Here you can connect with fellow members and access HerMind Room support at your campus.</p>
        ) : (
          <p className={styles.muted}>You haven't selected a campus yet. Update your profile to join a campus community.</p>
        )}
        <p className={styles.note}>
          Community features (e.g. peer support, events) can be extended in the next phase. For now, use <strong>Appointments</strong> to book a visit to the HerMind Room at your campus.
        </p>
      </section>
    </div>
  )
}
