function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-100 border-t-sky-600" />
      <p className="text-sm font-medium text-slate-500">{label}</p>
    </div>
  )
}

export default LoadingSpinner
