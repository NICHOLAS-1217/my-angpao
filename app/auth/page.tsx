'use client'

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { FcGoogle } from "react-icons/fc";

export default function page() {
  function handleLoginWithOAuth(provider: any) {
    const supabase = createClient()

    supabase.auth.signInWithOAuth({
      provider, 
      options: {
        redirectTo: "${origin}/auth/callback?next=/dashboard",
      }
    })
  }

  return (
    <div className="flex items-center justify-center w-full h-screen">

      <div className="w-100 rounded-md border p-5 space-y-5">
        <h1 className="text-2xl font-bold">🧧 My AngPao</h1>
        <p className="text-sm text-gray-300">Register now before CNY comes!</p>
        <Button 
          className="w-full flex items-center gap-2" 
          variant="outline"
          onClick={()=>handleLoginWithOAuth('google')}
        >
          <FcGoogle />Google
        </Button>
      </div>
    </div>
  )
}
