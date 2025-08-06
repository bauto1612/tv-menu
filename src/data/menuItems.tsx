import { Settings, Search, Heart, Tv, Film, Music, Gamepad2, Play, X } from "lucide-react"
import type { MenuItem } from "@/types/menu"

export const menuItems: MenuItem[] = [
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