import { MenuItem } from "@/components/ui/MenuItem"
import type { MenuItem as MenuItemType } from "@/types/menu"

interface MenuGridProps {
  menuItems: MenuItemType[]
  focusedIndex: number
  selectedItem: string | null
}

export function MenuGrid({ menuItems, focusedIndex, selectedItem }: MenuGridProps) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <MenuItem
            key={item.id}
            item={item}
            index={index}
            focusedIndex={focusedIndex}
            selectedItem={selectedItem}
          />
        ))}
      </div>
    </div>
  )
}