"use client"

import dynamic from "next/dynamic"

const GermanyMap = dynamic(
	() => import("@/components/germany-map").then((mod) => mod.GermanyMap),
	{
		ssr: false,
		loading: () => (
			<div className="w-full h-[500px] bg-gray-100 rounded-xl animate-pulse flex items-center justify-center">
				<span className="text-gray-400">Karte wird geladen...</span>
			</div>
		)
	}
)

interface Props {
	dormCounts?: Record<string, number>
}

export const GermanyMapWrapper = ({ dormCounts }: Props) => {
	return <GermanyMap dormCounts={dormCounts} />
}
