'use client'

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

type UserProfile = {
  id: string
  email?: string
  display_name?: string
  image_url?: string
}

export function useUser() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()

    const getUser = async () => {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser()

        if (!authUser) {
          setUser(null)
          return
        }

        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single()

        setUser({
          id: authUser.id,
          email: authUser.email,
          display_name: profile?.display_name || authUser.user_metadata?.full_name || 'User',
          image_url: profile?.image_url || authUser.user_metadata?.avatar_url
        })
      } catch (error) {
        console.error("failed to get user info:", error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [])

  return { user, loading }
}