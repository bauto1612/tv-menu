"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { Settings, Search, Heart, Tv, Film, Music, Gamepad2, Play, X } from "lucide-react"

interface MenuItem {
  id: string
  title: string
  subtitle: string
  icon: React.ReactNode
  gradient: string
}

const menuItems: MenuItem[] = [
  {
    id: "movies",
    title: "Movies",
    subtitle: "Latest releases",
    icon: <Film className="w-6 h-6" />,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    id: "tv-shows",
    title: "TV Shows",
    subtitle: "Trending series",
    icon: <Tv className="w-6 h-6" />,
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    id: "music",
    title: "Music",
    subtitle: "Your playlists",
    icon: <Music className="w-6 h-6" />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "games",
    title: "Games",
    subtitle: "Play & discover",
    icon: <Gamepad2 className="w-6 h-6" />,
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    id: "search",
    title: "Search",
    subtitle: "Find anything",
    icon: <Search className="w-6 h-6" />,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: "favorites",
    title: "Favorites",
    subtitle: "Your collection",
    icon: <Heart className="w-6 h-6" />,
    gradient: "from-red-500 to-rose-600",
  },
  {
    id: "recent",
    title: "Continue Watching",
    subtitle: "Pick up where you left",
    icon: <Play className="w-6 h-6" />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "settings",
    title: "Settings",
    subtitle: "Preferences",
    icon: <Settings className="w-6 h-6" />,
    gradient: "from-slate-500 to-gray-600",
  },
  {
    id: "quit",
    title: "Quit",
    subtitle: "Exit application",
    icon: <X className="w-6 h-6" />,
    gradient: "from-red-500 to-red-600",
  },
]

export default function TVMenu() {
  const [focusedIndex, setFocusedIndex] = useState(0)
  const [selectedItem, setSelectedItem] = useState<string | null>(null)

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowUp":
          event.preventDefault()
          setFocusedIndex((prev) => {
            const newIndex = prev - 3
            return newIndex < 0 ? prev : newIndex
          })
          break
        case "ArrowDown":
          event.preventDefault()
          setFocusedIndex((prev) => {
            const newIndex = prev + 3
            return newIndex >= menuItems.length ? prev : newIndex
          })
          break
        case "ArrowLeft":
          event.preventDefault()
          setFocusedIndex((prev) => {
            if (prev % 3 === 0) return prev
            return prev - 1
          })
          break
        case "ArrowRight":
          event.preventDefault()
          setFocusedIndex((prev) => {
            if (prev % 3 === 2) return prev
            return prev + 1 < menuItems.length ? prev + 1 : prev
          })
          break
        case "Enter":
        case " ":
          event.preventDefault()
          if (menuItems[focusedIndex].id === "quit") {
            // Handle quit application
            if (typeof window !== "undefined" && window.close) {
              window.close()
            } else {
              // Fallback for browsers that don't allow window.close()
              if (confirm("Are you sure you want to quit the application?")) {
                window.location.href = "about:blank"
              }
            }
          } else {
            setSelectedItem(menuItems[focusedIndex].id)
            setTimeout(() => setSelectedItem(null), 150)
          }
          break
      }
    },
    [focusedIndex],
  )

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900/50 via-black to-gray-900/50" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900/20 via-transparent to-transparent" />

      <div className="relative z-10 p-12">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl font-light mb-3 tracking-tight">Good evening</h1>
          <p className="text-gray-400 text-lg font-light">What would you like to watch?</p>
        </div>

        {/* Menu Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6">
            {menuItems.map((item, index) => (
              <div
                key={item.id}
                className={`
                  group relative transition-all duration-500 ease-out
                  ${focusedIndex === index ? "scale-105" : "scale-100"}
                `}
              >
                {/* Focus Ring */}
                <div
                  className={`
                    absolute -inset-1 rounded-2xl transition-all duration-300
                    ${
                      focusedIndex === index
                        ? "bg-white/10 backdrop-blur-xl ring-2 ring-white/30 shadow-2xl shadow-white/10"
                        : "bg-transparent"
                    }
                  `}
                />

                {/* Menu Item */}
                <div
                  className={`
                    relative h-28 rounded-xl overflow-hidden transition-all duration-300
                    bg-white/5 backdrop-blur-sm border border-white/10
                    ${focusedIndex === index ? "bg-white/10 border-white/20" : "hover:bg-white/8"}
                    ${selectedItem === item.id ? "scale-95" : ""}
                  `}
                >
                  {/* Gradient Accent */}
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${item.gradient}`} />

                  {/* Content */}
                  <div className="relative h-full flex items-center p-6">
                    {/* Icon */}
                    <div
                      className={`
                        flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center mr-4
                        bg-gradient-to-br ${item.gradient} shadow-lg
                        transition-transform duration-300
                        ${focusedIndex === index ? "scale-110" : ""}
                      `}
                    >
                      {item.icon}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-medium mb-1 truncate">{item.title}</h3>
                      <p className="text-sm text-gray-400 truncate">{item.subtitle}</p>
                    </div>

                    {/* Arrow Indicator */}
                    <div
                      className={`
                        flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center
                        transition-all duration-300
                        ${focusedIndex === index ? "bg-white/20 scale-100" : "bg-transparent scale-0"}
                      `}
                    >
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                  </div>

                  {/* Hover Glow */}
                  <div
                    className={`
                      absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 transition-opacity duration-300
                      ${focusedIndex === index ? "opacity-5" : ""}
                    `}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Hint */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">↑↓←→</kbd>
              <span>Navigate</span>
            </div>
            <div className="flex items-center space-x-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono">Enter</kbd>
              <span>Select</span>
            </div>
          </div>
        </div>

        {/* Time Display */}
        <div className="fixed top-8 right-8">
          <div className="text-right">
            <div className="text-2xl font-light">
              {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </div>
            <div className="text-sm text-gray-500">
              {new Date().toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
