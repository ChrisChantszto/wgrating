"use client"

import { useState } from "react"
import { StarRating } from "./star-rating"
import { RATING_CATEGORIES } from "@/data/bundeslaender"

interface ReviewFormProps {
	dormId: string
	dormName: string
}

const DURATION_OPTIONS = [
	"1 Semester",
	"2 Semester",
	"1 Jahr",
	"2 Jahre",
	"3+ Jahre"
]

const ROOM_TYPE_OPTIONS = [
	"Einzelzimmer",
	"Doppelzimmer",
	"Apartment",
	"WG-Zimmer",
	"Familienwohnung"
]

export const ReviewForm = ({ dormId, dormName }: ReviewFormProps) => {
	const [isOpen, setIsOpen] = useState(false)
	const [submitting, setSubmitting] = useState(false)
	const [submitted, setSubmitted] = useState(false)
	const [error, setError] = useState("")

	const [form, setForm] = useState({
		authorName: "",
		roomType: "",
		moveInYear: "",
		duration: "",
		ratingOverall: 0,
		ratingLocation: 0,
		ratingRoomQuality: 0,
		ratingPriceValue: 0,
		ratingInternet: 0,
		ratingFacilities: 0,
		ratingManagement: 0,
		ratingNoise: 0,
		ratingCommunity: 0,
		comment: "",
		pros: "",
		cons: "",
		tips: ""
	})

	const setRating = (key: string, value: number) => {
		setForm((prev) => ({ ...prev, [key]: value }))
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setError("")

		const requiredRatings = RATING_CATEGORIES.map((c) => c.key)
		const missingRatings = requiredRatings.filter((key) => form[key as keyof typeof form] === 0)
		if (missingRatings.length > 0) {
			setError("Bitte bewerte alle Kategorien (mindestens 1 Stern).")
			return
		}
		if (!form.comment.trim()) {
			setError("Bitte schreibe einen Kommentar.")
			return
		}

		setSubmitting(true)
		try {
			const res = await fetch("/api/reviews", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					dormId,
					authorName: form.authorName || "Anonym",
					roomType: form.roomType || null,
					moveInYear: form.moveInYear ? parseInt(form.moveInYear) : null,
					duration: form.duration || null,
					ratingOverall: form.ratingOverall,
					ratingLocation: form.ratingLocation,
					ratingRoomQuality: form.ratingRoomQuality,
					ratingPriceValue: form.ratingPriceValue,
					ratingInternet: form.ratingInternet,
					ratingFacilities: form.ratingFacilities,
					ratingManagement: form.ratingManagement,
					ratingNoise: form.ratingNoise,
					ratingCommunity: form.ratingCommunity,
					comment: form.comment,
					pros: form.pros || null,
					cons: form.cons || null,
					tips: form.tips || null
				})
			})

			if (!res.ok) {
				const data = await res.json()
				throw new Error(data.error || "Fehler beim Senden")
			}

			setSubmitted(true)
		} catch (err: any) {
			setError(err.message)
		} finally {
			setSubmitting(false)
		}
	}

	if (submitted) {
		return (
			<div id="review" className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
				<span className="text-4xl block mb-3">✅</span>
				<h3 className="text-xl font-bold text-green-800 mb-2">Danke für deine Bewertung!</h3>
				<p className="text-green-700">
					Deine Bewertung für {dormName} wurde gespeichert und hilft anderen Studierenden.
				</p>
			</div>
		)
	}

	if (!isOpen) {
		return (
			<div id="review" className="text-center">
				<button
					onClick={() => setIsOpen(true)}
					className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-primary-700 transition-colors shadow-lg"
				>
					✍️ Bewertung schreiben für {dormName}
				</button>
			</div>
		)
	}

	const currentYear = new Date().getFullYear()
	const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i)

	return (
		<form id="review" onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
			<h3 className="text-xl font-bold text-gray-900 mb-6">
				Bewertung für {dormName}
			</h3>

			{error && (
				<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
					{error}
				</div>
			)}

			{/* Author info */}
			<div className="grid sm:grid-cols-2 gap-4 mb-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Name (optional)</label>
					<input
						type="text"
						placeholder="Anonym"
						value={form.authorName}
						onChange={(e) => setForm((prev) => ({ ...prev, authorName: e.target.value }))}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Zimmertyp</label>
					<select
						value={form.roomType}
						onChange={(e) => setForm((prev) => ({ ...prev, roomType: e.target.value }))}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
					>
						<option value="">Auswählen...</option>
						{ROOM_TYPE_OPTIONS.map((rt) => (
							<option key={rt} value={rt}>{rt}</option>
						))}
					</select>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Einzugsjahr</label>
					<select
						value={form.moveInYear}
						onChange={(e) => setForm((prev) => ({ ...prev, moveInYear: e.target.value }))}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
					>
						<option value="">Auswählen...</option>
						{yearOptions.map((y) => (
							<option key={y} value={y}>{y}</option>
						))}
					</select>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Wohndauer</label>
					<select
						value={form.duration}
						onChange={(e) => setForm((prev) => ({ ...prev, duration: e.target.value }))}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
					>
						<option value="">Auswählen...</option>
						{DURATION_OPTIONS.map((d) => (
							<option key={d} value={d}>{d}</option>
						))}
					</select>
				</div>
			</div>

			{/* Rating categories */}
			<div className="mb-6">
				<h4 className="font-semibold text-gray-900 mb-4">Bewertungen (1-5 Sterne)</h4>
				<div className="grid sm:grid-cols-2 gap-4">
					{RATING_CATEGORIES.map((cat) => (
						<div key={cat.key} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
							<span className="text-sm font-medium text-gray-700">
								{cat.icon} {cat.label}
							</span>
							<StarRating
								rating={form[cat.key as keyof typeof form] as number}
								interactive
								onChange={(val) => setRating(cat.key, val)}
								showValue={false}
								size="md"
							/>
						</div>
					))}
				</div>
			</div>

			{/* Text fields */}
			<div className="space-y-4 mb-6">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">
						Deine Bewertung *
					</label>
					<textarea
						value={form.comment}
						onChange={(e) => setForm((prev) => ({ ...prev, comment: e.target.value }))}
						placeholder="Beschreibe deine Erfahrung im Wohnheim..."
						rows={4}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-y"
					/>
				</div>
				<div className="grid sm:grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							👍 Vorteile
						</label>
						<textarea
							value={form.pros}
							onChange={(e) => setForm((prev) => ({ ...prev, pros: e.target.value }))}
							placeholder="Was hat dir gefallen?"
							rows={3}
							className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-y"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 mb-1">
							👎 Nachteile
						</label>
						<textarea
							value={form.cons}
							onChange={(e) => setForm((prev) => ({ ...prev, cons: e.target.value }))}
							placeholder="Was hat dir nicht gefallen?"
							rows={3}
							className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-y"
						/>
					</div>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">
						💡 Tipps für zukünftige Bewohner
					</label>
					<textarea
						value={form.tips}
						onChange={(e) => setForm((prev) => ({ ...prev, tips: e.target.value }))}
						placeholder="Welche Tipps hast du für Studierende, die hier einziehen wollen?"
						rows={3}
						className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-y"
					/>
				</div>
			</div>

			<button
				type="submit"
				disabled={submitting}
				className="w-full bg-primary-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
			>
				{submitting ? "Wird gesendet..." : "Bewertung absenden"}
			</button>
		</form>
	)
}
