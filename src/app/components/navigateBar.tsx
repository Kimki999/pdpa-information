"use client"

import Link from "next/link"
import { useState, useRef } from "react"
import { ShieldUser, ChevronDown } from "lucide-react"

export default function Header() {
  const [open, setOpen] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleOpen = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setOpen(true)
  }

  const handleClose = () => {
    timeoutRef.current = setTimeout(() => {
      setOpen(false)
    }, 150) // small delay (150ms)
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 lg:px-40 py-4 bg-white dark:bg-slate-900 sticky top-0 z-50">
      <div className="flex items-center gap-8">

        {/* Logo */}
        <Link href="/">
            <div className="cursor-default flex items-center gap-3 text-blue-600 hover:cursor-pointer">
                <ShieldUser className="w-7 h-7" />
                <h2 className="text-xl font-bold">PDPA</h2>
            </div>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">

          <a href="#what-is-pdpa" className="hover:text-blue-600">
            PDPA คืออะไร
          </a>

          <a href="#personal-data-types" className="hover:text-blue-600">
            ข้อมูลส่วนบุคคล
          </a>

          <a href="#who-is-under-pdpa" className="hover:text-blue-600">
            ใครต้องอยู่ภายใต้ PDPA
          </a>

          {/* Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleOpen}
            onMouseLeave={handleClose}
          >
            <button className="flex items-center gap-1 hover:text-blue-600">
              เพิ่มเติม
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute top-full mt-2 left-0 w-64 bg-white dark:bg-slate-800 shadow-lg rounded-xl border border-slate-200 dark:border-slate-700 transition-all duration-200 origin-top
                ${
                  open
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95 pointer-events-none"
                }
              `}
            >
              <div className="flex flex-col py-2 text-sm">
                <a href="#misconceptions" className="px-5 py-2 hover:bg-slate-100 dark:hover:bg-slate-700">
                  ข้อมูลที่คนมักเข้าใจผิด
                </a>
                <a href="#implementation-steps" className="px-5 py-2 hover:bg-slate-100 dark:hover:bg-slate-700">
                  ขั้นตอนการทำตาม PDPA
                </a>
                <a href="#penalties" className="px-5 py-2 hover:bg-slate-100 dark:hover:bg-slate-700">
                  บทลงโทษ
                </a>
                <Link href="/sources" className="px-5 py-2 hover:bg-slate-100 dark:hover:bg-slate-700">
                  แหล่งที่มาข้อมูล
                </Link>
              </div>
            </div>

          </div>
        </nav>
      </div>
    </header>
  )
}