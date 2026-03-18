import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/dashboard" className={styles.logo}>HerMind</Link>
        <nav className={styles.nav}>
          <Link to="/dashboard" className={location.pathname === '/dashboard' ? styles.active : ''}>Dashboard</Link>
          <Link to="/mood" className={location.pathname === '/mood' ? styles.active : ''}>Mood</Link>
          <Link to="/appointments" className={location.pathname === '/appointments' ? styles.active : ''}>Appointments</Link>
          <Link to="/community" className={location.pathname === '/community' ? styles.active : ''}>Community</Link>
          <span className={styles.user}>{user?.full_name}</span>
          <button type="button" onClick={handleLogout} className={styles.logout}>Log out</button>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
