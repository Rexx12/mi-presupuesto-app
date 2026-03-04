export function Dialog({ open, onOpenChange, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div className="z-50 w-full max-w-lg p-6 animate-in fade-in zoom-in-95">{children}</div>
    </div>
  );
}
export function DialogContent({ className = "", children }) {
  return <div className={`relative rounded-xl bg-white p-6 shadow-lg ${className}`}>{children}</div>
}
export function DialogHeader({ className = "", children }) {
  return <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`}>{children}</div>
}
export function DialogTitle({ className = "", children }) {
  return <h2 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>{children}</h2>
}