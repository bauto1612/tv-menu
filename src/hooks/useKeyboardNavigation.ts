"use client"

import { useState, useEffect, useCallback } from "react"
import type { MenuItem } from "@/types/menu"

interface UseKeyboardNavigationProps {
  menuItems: MenuItem[]
  onSelect: (itemId: string) => void
}

export function useKeyboardNavigation({ menuItems, onSelect }: UseKeyboardNavigationProps) {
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
          const currentItem = menuItems[focusedIndex]
          if (currentItem) {
            setSelectedItem(currentItem.id)
            setTimeout(() => setSelectedItem(null), 150)
            onSelect(currentItem.id)
          }
          break
      }
    },
    [focusedIndex, menuItems, onSelect],
  )

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  return {
    focusedIndex,
    selectedItem,
  }
}