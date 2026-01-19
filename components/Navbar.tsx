'use client'

import Link from "next/link";
import Profile from "./Profile";
import { usePathname } from "next/navigation"

export default function Navbar() {
  const pathname = usePathname()

  if (pathname.startsWith('/auth')) {
    return null
  }

  return (
    <div className="py-10">
      <div className="flex justify-between items-center">
          <Link href="/">
            <h1 className="text-xl font-bonld">🧧 My AngPao</h1>
          </Link>
          <Profile />
      </div>
    </div>
  )
}
