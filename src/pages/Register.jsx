import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { auth, campuses } from '../api'
import styles from './Auth.module.css'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [full_name, setFullName] = useState('')
  const [campus_id, setCampusId] = useState('')
  const [campusList, setCampusList] = useState([])
  const [campusError, setCampusError] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    campuses()
      .then((r) => { setCampusList(r.campuses || []); setCampusError(''); })
      .catch((e) => setCampusError(e.message || 'Could not load campuses. Is the backend running?'))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const body = { email, password, full_name }
      if (campus_id) body.campus_id = parseInt(campus_id, 10)
      const { token } = await auth.register(body)
      await login(token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create account</h1>
        <p className={styles.subtitle}>HerMind Initiative</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <div className={styles.error}>{error}</div>}
          <label>
            Full name
            <input type="text" value={full_name} onChange={(e) => setFullName(e.target.value)} required autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
          </label>
          <label>
            Campus (HerMind community)
            <select value={campus_id} onChange={(e) => setCampusId(e.target.value)} disabled={!!campusError}>
              <option value="">Select campus</option>
              {campusList.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {campusError && <span className={styles.campusError}>{campusError}</span>}
          </label>
          <button type="submit" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
        </form>
        <p className={styles.footer}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
