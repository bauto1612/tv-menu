"use client"

import { BackgroundOverlay } from "@/components/layout/BackgroundOverlay"
import { MenuGrid } from "@/components/features/MenuGrid"
import { NavigationHint } from "@/components/ui/NavigationHint"
import { TimeDisplay } from "@/components/ui/TimeDisplay"
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation"
import { menuItems } from "@/data/menuItems"

export function TVMenu() {
  const handleMenuSelect = (itemId: string) => {
    if (itemId === "quit") {
      if (typeof window !== "undefined" && window.close) {
        window.close()
      } else {
        if (confirm("Are you sure you want to quit the application?")) {
          window.location.href = "about:blank"
        }
      }
    }
  }

  const { focusedIndex, selectedItem } = useKeyboardNavigation({
    menuItems,
    onSelect: handleMenuSelect,
  })

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <BackgroundOverlay />

      <div className="relative z-10 p-12">
        <div className="mb-16">
          <h1 className="text-5xl font-light mb-3 tracking-tight">Good evening</h1>
          <p className="text-gray-400 text-lg font-light">What would you like to watch?</p>
        </div>

        <MenuGrid
          menuItems={menuItems}
          focusedIndex={focusedIndex}
          selectedItem={selectedItem}
        />
      </div>

      <NavigationHint />
      <TimeDisplay />
    </div>
  )
}