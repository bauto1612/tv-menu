export function NavigationHint() {
  return (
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
  )
}