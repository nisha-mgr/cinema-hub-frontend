import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession, messageOf } from '../api/accountApi'

// Loads the signed-in user. Sends visitors to /signin, and people with the
// wrong role to their own page.
export default function useSession(role) {
  const navigate = useNavigate()
  const [state, setState] = useState({ loading: true, session: null, error: '' })

  const reload = useCallback(async () => {
    try {
      const session = await getSession()
      if (!session) return navigate('/signin', { replace: true })
      if (role && session.role !== role) {
        return navigate(session.role === 'owner' ? '/owner' : '/account', { replace: true })
      }
      setState({ loading: false, session, error: '' })
    } catch (err) {
      setState({ loading: false, session: null, error: messageOf(err) })
    }
  }, [role, navigate])

  useEffect(() => {
    reload()
  }, [reload])

  return { ...state, reload }
}