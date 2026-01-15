'use client'

import { useUser } from "@/hooks/use-user";
import Link from "next/link"
import { LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { SignOutButton } from "./SignOutButton";

export default function Profile() {
  const { user, loading } = useUser()

  // loading
  if (loading) {
    return (
      <Card className="w-full max-w-md bg-slate-900 border-slate-800 shadow-md">
        <CardContent className="flex items-center gap-3 px-3">
          <Skeleton className="h-10 w-10 rounded-full bg-slate-800" />
          <Skeleton className="h-4 w-24 bg-slate-800" />
        </CardContent>
      </Card>
    )
  }

  // not logged in
  if (!user) {
    return (
      <Card className="w-50 max-w-md bg-slate-900 border-slate-800 shadow-md">
        <CardContent className="px-3">
          <Link href='/auth' className="w-full">
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white gap-2 font-bold shadow-red-900/20 shadow-lg">
              <LogIn size={16} />
              Login / Sign Up
            </Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  // signed in
  return (
    <Card className="w-full max-w-md bg-slate-950 border-slate-800 shadow-lg hover:border-red-900/50 transition-colors">
      <CardContent className="flex items-center justify-between px-3">
        
        <div className="flex items-center gap-3 overflow-hidden">
          <Avatar className="h-10 w-10 border-2 border-red-600 ring-2 ring-slate-900">
            <AvatarImage src={user.image_url} />
            <AvatarFallback className="bg-red-900 text-red-200 font-bold text-xs">
              {user.display_name?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <h2 className="text-sm font-bold text-slate-100 truncate min-w-0">
            {user.display_name}
          </h2>
        </div>

        <div className="shrink-0 pl-2">
          <SignOutButton />
        </div>

      </CardContent>
    </Card>
  )
}