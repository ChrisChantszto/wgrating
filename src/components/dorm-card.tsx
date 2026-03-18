import Link from "next/link"
import { StarRating } from "./star-rating"

export interface DormCardData {
	id: string
	name: string
	slug: string
	city: { name: string }
	bundesland: { name: string; slug: string }
	operator: string
	rentMin: number | null
	rentMax: number | null
	avgOverall: number
	reviewCount: number
	roomTypes: string[]
}

export const DormCard = ({ dorm }: { dorm: DormCardData }) => {
	const rentDisplay = dorm.rentMin && dorm.rentMax
		? `€${dorm.rentMin}–${dorm.rentMax}/Monat`
		: dorm.rentMin
			? `ab €${dorm.rentMin}/Monat`
			: null

	return (
		<Link
			href={`/dorms/${dorm.slug}`}
			className="block bg-white rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-200 overflow-hidden group"
		>
			<div className="p-5">
				<div className="flex items-start justify-between gap-3 mb-3">
					<div className="min-w-0">
						<h3 className="font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors truncate">
							{dorm.name}
						</h3>
						<p className="text-sm text-gray-500 mt-0.5">
							{dorm.city.name}, {dorm.bundesland.name}
						</p>
					</div>
					{dorm.reviewCount > 0 && (
						<div className="shrink-0 text-right">
							<StarRating rating={dorm.avgOverall} size="sm" />
							<p className="text-xs text-gray-500 mt-0.5">
								{dorm.reviewCount} {dorm.reviewCount === 1 ? "Bewertung" : "Bewertungen"}
							</p>
						</div>
					)}
				</div>

				<div className="flex flex-wrap gap-2 mb-3">
					<span className="inline-flex items-center gap-1 text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full">
						🏢 {dorm.operator}
					</span>
					{rentDisplay && (
						<span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">
							💰 {rentDisplay}
						</span>
					)}
				</div>

				{dorm.roomTypes.length > 0 && (
					<div className="flex flex-wrap gap-1.5">
						{dorm.roomTypes.slice(0, 3).map((type) => (
							<span
								key={type}
								className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
							>
								{type}
							</span>
						))}
						{dorm.roomTypes.length > 3 && (
							<span className="text-xs text-gray-400">
								+{dorm.roomTypes.length - 3} mehr
							</span>
						)}
					</div>
				)}

				{dorm.reviewCount === 0 && (
					<p className="text-sm text-gray-400 italic">Noch keine Bewertungen — sei der Erste!</p>
				)}
			</div>
		</Link>
	)
}
