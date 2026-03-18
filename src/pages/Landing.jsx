import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Landing.module.css'

export default function Landing() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.title}>HerMind AI</h1>
        <p className={styles.subtitle}>
          Hello there! I support  mental health of female university students.
          Track your mood, understand your emotions, and connect with support when you need it.
        </p>
        <div className={styles.cta}>
          <Link to="/login" className={styles.primary}>Sign in</Link>
          <Link to="/register" className={styles.secondary}>Create account</Link>
        </div>
      </header>
      <section className={styles.features}>
        <div className={styles.card}>
          <span className={styles.icon}></span>
          <h3>Mood tracking</h3>
          <p>Write how you feel. Our AI analyzes your words to understand your emotional state.</p>
        </div>
        <div className={styles.card}>
         
          <h3>Emotion recognition</h3>
          <p>Optional face-based emotion check to complement your written mood.</p>
        </div>
        <div className={styles.card}>
          
          <h3>HerMind Room</h3>
          <p>Book appointments with specialists at your campus when you need in-person support.</p>
        </div>
        <div className={styles.card}>
          
          <h3>Community</h3>
          <p>Join your campus community and access a safe, supportive space.</p>
        </div>
      </section>
    </div>
  )
}
