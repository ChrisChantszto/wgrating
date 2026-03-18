import { StarRating } from "./star-rating"

export interface ReviewData {
	id: string
	authorName: string
	roomType: string | null
	moveInYear: number | null
	duration: string | null
	ratingOverall: number
	comment: string
	pros: string | null
	cons: string | null
	tips: string | null
	helpful: number
	createdAt: string
}

export const ReviewCard = ({ review }: { review: ReviewData }) => {
	const date = new Date(review.createdAt).toLocaleDateString("de-DE", {
		year: "numeric",
		month: "long",
		day: "numeric"
	})

	return (
		<div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
			<div className="flex items-start justify-between gap-4 mb-3">
				<div>
					<div className="flex items-center gap-2 mb-1">
						<span className="font-semibold text-gray-900">{review.authorName}</span>
						<StarRating rating={review.ratingOverall} size="sm" />
					</div>
					<div className="flex flex-wrap gap-2 text-xs text-gray-500">
						{review.roomType && (
							<span className="bg-gray-100 px-2 py-0.5 rounded">{review.roomType}</span>
						)}
						{review.moveInYear && (
							<span className="bg-gray-100 px-2 py-0.5 rounded">Einzug {review.moveInYear}</span>
						)}
						{review.duration && (
							<span className="bg-gray-100 px-2 py-0.5 rounded">{review.duration}</span>
						)}
					</div>
				</div>
				<time className="text-xs text-gray-400 shrink-0">{date}</time>
			</div>

			<p className="text-gray-700 leading-relaxed mb-3">{review.comment}</p>

			{(review.pros || review.cons) && (
				<div className="grid sm:grid-cols-2 gap-3 mb-3">
					{review.pros && (
						<div className="bg-green-50 rounded-lg p-3">
							<p className="text-xs font-semibold text-green-700 mb-1">👍 Vorteile</p>
							<p className="text-sm text-green-800">{review.pros}</p>
						</div>
					)}
					{review.cons && (
						<div className="bg-red-50 rounded-lg p-3">
							<p className="text-xs font-semibold text-red-700 mb-1">👎 Nachteile</p>
							<p className="text-sm text-red-800">{review.cons}</p>
						</div>
					)}
				</div>
			)}

			{review.tips && (
				<div className="bg-accent-50 rounded-lg p-3">
					<p className="text-xs font-semibold text-amber-700 mb-1">💡 Tipp</p>
					<p className="text-sm text-amber-800">{review.tips}</p>
				</div>
			)}
		</div>
	)
}
