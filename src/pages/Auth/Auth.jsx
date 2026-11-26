
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import styles from './Auth.module.css'
import logo from '../../assets/trazio-logo-header.png'

function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  
async function handleSubmit(e) {
  e.preventDefault()
  setError('')
  setSuccess('')
  setLoading(true)

  try {
    if (isLogin) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single()

      if (profileError) throw profileError

      if (profile.role === 'admin') {
        window.location.href = '/admin'
      } else {
        window.location.href = '/'
      }
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
        },
      })

      if (error) throw error

      setSuccess(
        'Registration successful! Please check your email to verify your account.'
      )
    }
  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
}


  return (
    <main className={styles.authPage}>
      <section className={styles.authCard}>
        <a href="/" className={styles.backLink}>← Back to TRAZIO</a>

        <div className={styles.brandMark}>
  <img src={logo} alt="TRAZIO Logo" />
</div>

        <h1>{isLogin ? 'Welcome Back' : 'Create Your Account'}</h1>

        <p className={styles.subtitle}>
          {isLogin
            ? 'Sign in to manage your shipments and deliveries.'
            : 'Join TRAZIO and manage your deliveries smarter.'}
        </p>

        <div className={styles.tabs}>
          <button
            type="button"
            className={isLogin ? styles.activeTab : ''}
            onClick={() => {
              setIsLogin(true)
              setError('')
              setSuccess('')
            }}
          >
            Login
          </button>

          <button
            type="button"
            className={!isLogin ? styles.activeTab : ''}
            onClick={() => {
              setIsLogin(false)
              setError('')
              setSuccess('')
            }}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Full Name
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
          )}

          <label>
            Email Address
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </label>

          {error && <p className={styles.error}>{error}</p>}
          {success && <p className={styles.success}>{success}</p>}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Sign In →'
                : 'Create Account →'}
          </button>
        </form>

        <p className={styles.switchText}>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin)
              setError('')
              setSuccess('')
            }}
          >
            {isLogin ? ' Register' : ' Login'}
          </button>
        </p>

        <div className={styles.authFooter}>
          SECURE ACCESS · POWERED BY TRAZIO
        </div>
      </section>
    </main>
  )
}

export default Auth
