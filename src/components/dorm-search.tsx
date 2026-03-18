"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useState, useCallback } from "react"
import { BUNDESLAENDER } from "@/data/bundeslaender"

export const DormSearch = () => {
	const router = useRouter()
	const searchParams = useSearchParams()
	const [query, setQuery] = useState(searchParams.get("q") ?? "")
	const [bundesland, setBundesland] = useState(searchParams.get("bundesland") ?? "")
	const [sort, setSort] = useState(searchParams.get("sort") ?? "rating")

	const applyFilters = useCallback(() => {
		const params = new URLSearchParams()
		if (query) params.set("q", query)
		if (bundesland) params.set("bundesland", bundesland)
		if (sort) params.set("sort", sort)
		router.push(`/dorms?${params.toString()}`)
	}, [query, bundesland, sort, router])

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") applyFilters()
	}

	return (
		<div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-sm">
			<div className="flex flex-col sm:flex-row gap-3">
				<div className="flex-1 relative">
					<svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
					</svg>
					<input
						type="text"
						placeholder="Wohnheim, Stadt oder Betreiber suchen..."
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={handleKeyDown}
						className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
					/>
				</div>
				<select
					value={bundesland}
					onChange={(e) => {
						setBundesland(e.target.value)
						setTimeout(applyFilters, 0)
					}}
					className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
				>
					<option value="">Alle Bundesländer</option>
					{BUNDESLAENDER.map((bl) => (
						<option key={bl.slug} value={bl.slug}>{bl.name}</option>
					))}
				</select>
				<select
					value={sort}
					onChange={(e) => {
						setSort(e.target.value)
						setTimeout(applyFilters, 0)
					}}
					className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white"
				>
					<option value="rating">Beste Bewertung</option>
					<option value="reviews">Meiste Bewertungen</option>
					<option value="price-low">Miete: niedrig → hoch</option>
					<option value="price-high">Miete: hoch → niedrig</option>
					<option value="newest">Neueste</option>
				</select>
				<button
					onClick={applyFilters}
					className="bg-primary-600 text-white px-6 py-2.5 rounded-lg hover:bg-primary-700 transition-colors font-medium shrink-0"
				>
					Suchen
				</button>
			</div>
		</div>
	)
}
