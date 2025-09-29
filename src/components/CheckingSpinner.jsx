
export const CheckingSpinner = () => {
  return (
    <div className="fixed inset-0">
        <div className="flex flex-col items-center justify-center h-full">
            <span className="loader-checking"></span>
            <p className="animate-pulse text-neutral-600 font-medium">Loading...</p>
        </div>
    </div>
  )
}
