const LoadingSpinner = ({ size = 'md', text = '' }) => {
  const sizes = { sm: 'h-5 w-5', md: 'h-8 w-8', lg: 'h-12 w-12' }
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizes[size]} animate-spin rounded-full border-2 border-[#243042] border-t-primary`} />
      {text && <p className="text-sm text-[#7B899D]">{text}</p>}
    </div>
  )
}

export default LoadingSpinner