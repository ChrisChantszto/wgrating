"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import Link from "next/link"
import { BUNDESLAENDER, type BundeslandData } from "@/data/bundeslaender"

const createStateIcon = (name: string) => {
	return L.divIcon({
		className: "custom-marker",
		html: `<div style="
			background: linear-gradient(135deg, #2563eb, #1d4ed8);
			color: white;
			padding: 6px 12px;
			border-radius: 20px;
			font-size: 12px;
			font-weight: 600;
			white-space: nowrap;
			box-shadow: 0 2px 8px rgba(0,0,0,0.3);
			border: 2px solid white;
			text-align: center;
			cursor: pointer;
			transition: transform 0.2s;
		">${name}</div>`,
		iconSize: [0, 0],
		iconAnchor: [0, 0]
	})
}

const GERMANY_CENTER: [number, number] = [51.1657, 10.4515]
const GERMANY_ZOOM = 6

const FitBounds = () => {
	const map = useMap()
	useEffect(() => {
		map.setView(GERMANY_CENTER, GERMANY_ZOOM)
	}, [map])
	return null
}

interface DormCountMap {
	[slug: string]: number
}

interface GermanyMapProps {
	dormCounts?: DormCountMap
}

export const GermanyMap = ({ dormCounts = {} }: GermanyMapProps) => {
	const [mounted, setMounted] = useState(false)

	useEffect(() => {
		setMounted(true)
	}, [])

	if (!mounted) {
		return (
			<div className="w-full h-[500px] bg-gray-100 rounded-xl animate-pulse flex items-center justify-center">
				<span className="text-gray-400 text-lg">Karte wird geladen...</span>
			</div>
		)
	}

	return (
		<div className="w-full h-[500px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
			<MapContainer
				center={GERMANY_CENTER}
				zoom={GERMANY_ZOOM}
				scrollWheelZoom={true}
				className="h-full w-full"
			>
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>
				<FitBounds />
				{BUNDESLAENDER.map((bl: BundeslandData) => (
					<Marker
						key={bl.slug}
						position={[bl.latitude, bl.longitude]}
						icon={createStateIcon(bl.name)}
					>
						<Popup>
							<div className="text-center p-1">
								<h3 className="font-bold text-base mb-1">{bl.name}</h3>
								<p className="text-gray-600 text-sm mb-2">
									{dormCounts[bl.slug] ?? 0} Wohnheime
								</p>
								<Link
									href={`/bundesland/${bl.slug}`}
									className="inline-block bg-blue-600 text-white text-sm px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors"
								>
									Wohnheime ansehen →
								</Link>
							</div>
						</Popup>
					</Marker>
				))}
			</MapContainer>
		</div>
	)
}
