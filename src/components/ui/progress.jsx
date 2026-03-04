export function Progress({ value, className = "", indicatorColor = "#4f46e5", ...props }) {
  return (
    <div className={`relative h-2 w-full overflow-hidden rounded-full bg-slate-100 ${className}`} {...props}>
      <div 
        className="h-full w-full flex-1 transition-all duration-500 ease-in-out" 
        style={{ transform: `translateX(-${100 - (value || 0)}%)`, backgroundColor: indicatorColor }}
      />
    </div>
  )
}