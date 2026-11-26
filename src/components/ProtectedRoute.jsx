
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

function ProtectedRoute({ children, requiredRole }) {
  const [authorized, setAuthorized] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function checkAccess() {
      try {
        const { data: { session }, error: sessionError } =
          await supabase.auth.getSession()

        if (sessionError) throw sessionError

        if (!session) {
          window.location.replace('/auth')
          return
        }

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single()

        if (profileError) throw profileError

        if (profile.role !== requiredRole) {
          window.location.replace(
            profile.role === 'admin' ? '/admin' : '/'
          )
          return
        }

        if (active) setAuthorized(true)
      } catch (error) {
        console.error('Access verification failed:', error)
        window.location.replace('/auth')
      } finally {
        if (active) setLoading(false)
      }
    }

    checkAccess()

    return () => {
      active = false
    }
  }, [requiredRole])

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>
      Verifying access...
    </div>
  }

  if (!authorized) return null

  return children
}

export default ProtectedRoute
