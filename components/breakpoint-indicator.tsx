export function BreakpointIndicator() {
  return (
    <div className="fixed bottom-3 right-3 z-100 font-mono text-xs font-light opacity-50">
      <div className="rounded-md bg-stone-900 px-3 py-1.5 text-white shadow-lg">
        <span className="block sm:hidden">base</span>
        <span className="hidden sm:block md:hidden">sm</span>
        <span className="hidden md:block lg:hidden">md</span>
        <span className="hidden lg:block xl:hidden">lg</span>
        <span className="hidden xl:block 2xl:hidden">xl</span>
        <span className="hidden 2xl:block">2xl</span>
      </div>
    </div>
  )
}
