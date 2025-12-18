"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"

import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineFundProjectionScreen,
  AiFillStar,
} from "react-icons/ai"
import { CgGitFork, CgFileDocument } from "react-icons/cg"
import { ImBlog } from "react-icons/im"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: AiOutlineHome },
  { href: "/about", label: "About", icon: AiOutlineUser },
  { href: "/projects", label: "Projects", icon: AiOutlineFundProjectionScreen },
  { href: "/resume", label: "Resume", icon: CgFileDocument },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all",
        isScrolled
          ? "bg-background/80 backdrop-blur border-b"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Logo"
            width={40}
            height={40}
            priority
          />
        </Link>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition"
              >
                <Icon className="text-base" />
                {item.label}
              </Link>
            )
          })}

          <Link
            href="https://soumyajitblogs.vercel.app/"
            target="_blank"
            className="flex items-center gap-1 text-sm font-medium"
          >
            <ImBlog />
            Blogs
          </Link>

          <Button asChild size="sm" variant="outline">
            <a
              href="https://github.com/soumyajit4419/Portfolio"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1"
            >
              <CgGitFork />
              <AiFillStar />
            </a>
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className="block h-0.5 w-6 bg-foreground mb-1" />
          <span className="block h-0.5 w-6 bg-foreground mb-1" />
          <span className="block h-0.5 w-6 bg-foreground" />
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col gap-4 p-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2"
                >
                  <Icon />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
