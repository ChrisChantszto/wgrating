interface RatingBarProps {
	label: string
	icon: string
	value: number
	maxValue?: number
}

export const RatingBar = ({ label, icon, value, maxValue = 5 }: RatingBarProps) => {
	const percentage = (value / maxValue) * 100
	const getColor = (val: number) => {
		if (val >= 4) return "bg-green-500"
		if (val >= 3) return "bg-yellow-500"
		if (val >= 2) return "bg-orange-500"
		return "bg-red-500"
	}

	return (
		<div className="flex items-center gap-3">
			<span className="text-lg">{icon}</span>
			<span className="text-sm font-medium text-gray-700 w-32 shrink-0">{label}</span>
			<div className="flex-1 bg-gray-200 rounded-full h-2.5">
				<div
					className={`h-2.5 rounded-full transition-all duration-500 ${getColor(value)}`}
					style={{ width: `${percentage}%` }}
				/>
			</div>
			<span className="text-sm font-bold text-gray-800 w-8 text-right">
				{value.toFixed(1)}
			</span>
		</div>
	)
}
