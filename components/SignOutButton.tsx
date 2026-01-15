'use client'

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export function SignOutButton() {

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <Button 
      variant="ghost" 
      onClick={handleSignOut} 
      className="text-slate-500 hover:text-red-600 hover:bg-red-50 gap-2"
    >
      <LogOut size={16} />
      <span>Sign Out</span>
    </Button>
  )
}