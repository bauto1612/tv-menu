import type { MenuItem as MenuItemType } from "@/types/menu"

interface MenuItemProps {
  item: MenuItemType
  index: number
  focusedIndex: number
  selectedItem: string | null
}

export function MenuItem({ item, index, focusedIndex, selectedItem }: MenuItemProps) {
  const isFocused = focusedIndex === index
  const isSelected = selectedItem === item.id

  return (
    <div
      className={`
        group relative transition-all duration-500 ease-out
        ${isFocused ? "scale-105" : "scale-100"}
      `}
    >
      <div
        className={`
          absolute -inset-1 rounded-2xl transition-all duration-300
          ${
            isFocused
              ? "bg-white/10 backdrop-blur-xl ring-2 ring-white/30 shadow-2xl shadow-white/10"
              : "bg-transparent"
          }
        `}
      />

      <div
        className={`
          relative h-28 rounded-xl overflow-hidden transition-all duration-300
          bg-white/5 backdrop-blur-sm border border-white/10
          ${isFocused ? "bg-white/10 border-white/20" : "hover:bg-white/8"}
          ${isSelected ? "scale-95" : ""}
        `}
      >
        <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${item.gradient}`} />

        <div className="relative h-full flex items-center p-6">
          <div
            className={`
              flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center mr-4
              bg-gradient-to-br ${item.gradient} shadow-lg
              transition-transform duration-300
              ${isFocused ? "scale-110" : ""}
            `}
          >
            {item.icon}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-medium mb-1 truncate">{item.title}</h3>
            <p className="text-sm text-gray-400 truncate">{item.subtitle}</p>
          </div>

          <div
            className={`
              flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center
              transition-all duration-300
              ${isFocused ? "bg-white/20 scale-100" : "bg-transparent scale-0"}
            `}
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </div>

        <div
          className={`
            absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 transition-opacity duration-300
            ${isFocused ? "opacity-5" : ""}
          `}
        />
      </div>
    </div>
  )
}