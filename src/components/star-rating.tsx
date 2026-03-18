"use client"

interface StarRatingProps {
	rating: number
	maxRating?: number
	size?: "sm" | "md" | "lg"
	showValue?: boolean
	interactive?: boolean
	onChange?: (rating: number) => void
}

export const StarRating = ({
	rating,
	maxRating = 5,
	size = "md",
	showValue = true,
	interactive = false,
	onChange
}: StarRatingProps) => {
	const sizeClasses = {
		sm: "w-4 h-4",
		md: "w-5 h-5",
		lg: "w-7 h-7"
	}

	const textSizes = {
		sm: "text-xs",
		md: "text-sm",
		lg: "text-lg"
	}

	return (
		<div className="flex items-center gap-1">
			{Array.from({ length: maxRating }, (_, i) => {
				const starValue = i + 1
				const filled = starValue <= Math.round(rating)

				return (
					<button
						key={i}
						type={interactive ? "button" : undefined}
						disabled={!interactive}
						onClick={() => interactive && onChange?.(starValue)}
						className={`${interactive ? "cursor-pointer hover:scale-110" : "cursor-default"} transition-transform disabled:opacity-100`}
						aria-label={`${starValue} Sterne`}
					>
						<svg
							className={`${sizeClasses[size]} ${filled ? "text-accent-400" : "text-gray-300"}`}
							fill="currentColor"
							viewBox="0 0 20 20"
						>
							<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
						</svg>
					</button>
				)
			})}
			{showValue && (
				<span className={`${textSizes[size]} font-semibold text-gray-700 ml-1`}>
					{rating.toFixed(1)}
				</span>
			)}
		</div>
	)
}
