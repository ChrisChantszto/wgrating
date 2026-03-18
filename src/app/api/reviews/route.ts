import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const POST = async (request: NextRequest) => {
	try {
		const body = await request.json()

		const {
			dormId,
			authorName,
			roomType,
			moveInYear,
			duration,
			ratingOverall,
			ratingLocation,
			ratingRoomQuality,
			ratingPriceValue,
			ratingInternet,
			ratingFacilities,
			ratingManagement,
			ratingNoise,
			ratingCommunity,
			comment,
			pros,
			cons,
			tips
		} = body

		if (!dormId || !comment?.trim()) {
			return NextResponse.json(
				{ error: "dormId und Kommentar sind erforderlich" },
				{ status: 400 }
			)
		}

		const ratings = [
			ratingOverall, ratingLocation, ratingRoomQuality, ratingPriceValue,
			ratingInternet, ratingFacilities, ratingManagement, ratingNoise, ratingCommunity
		]
		if (ratings.some((r) => !r || r < 1 || r > 5)) {
			return NextResponse.json(
				{ error: "Alle Bewertungen müssen zwischen 1 und 5 liegen" },
				{ status: 400 }
			)
		}

		const dorm = await prisma.dorm.findUnique({ where: { id: dormId } })
		if (!dorm) {
			return NextResponse.json({ error: "Wohnheim nicht gefunden" }, { status: 404 })
		}

		const review = await prisma.review.create({
			data: {
				dormId,
				authorName: authorName || "Anonym",
				roomType,
				moveInYear,
				duration,
				ratingOverall,
				ratingLocation,
				ratingRoomQuality,
				ratingPriceValue,
				ratingInternet,
				ratingFacilities,
				ratingManagement,
				ratingNoise,
				ratingCommunity,
				comment: comment.trim(),
				pros: pros?.trim() || null,
				cons: cons?.trim() || null,
				tips: tips?.trim() || null
			}
		})

		// Recalculate dorm averages
		const allReviews = await prisma.review.findMany({ where: { dormId } })
		const count = allReviews.length
		const avg = (field: keyof typeof allReviews[0]) =>
			allReviews.reduce((sum, r) => sum + (r[field] as number), 0) / count

		await prisma.dorm.update({
			where: { id: dormId },
			data: {
				reviewCount: count,
				avgOverall: avg("ratingOverall"),
				avgLocation: avg("ratingLocation"),
				avgRoomQuality: avg("ratingRoomQuality"),
				avgPriceValue: avg("ratingPriceValue"),
				avgInternet: avg("ratingInternet"),
				avgFacilities: avg("ratingFacilities"),
				avgManagement: avg("ratingManagement"),
				avgNoise: avg("ratingNoise"),
				avgCommunity: avg("ratingCommunity")
			}
		})

		return NextResponse.json(review, { status: 201 })
	} catch (error) {
		console.error("Error creating review:", error)
		return NextResponse.json(
			{ error: "Fehler beim Speichern der Bewertung" },
			{ status: 500 }
		)
	}
}
