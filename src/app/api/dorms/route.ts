import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const GET = async (request: NextRequest) => {
	try {
		const { searchParams } = new URL(request.url)
		const q = searchParams.get("q")
		const bundesland = searchParams.get("bundesland")
		const sort = searchParams.get("sort") ?? "rating"
		const limit = Math.min(parseInt(searchParams.get("limit") ?? "50"), 100)

		const where: any = {}
		if (q) {
			where.OR = [
				{ name: { contains: q, mode: "insensitive" } },
				{ city: { name: { contains: q, mode: "insensitive" } } },
				{ operator: { contains: q, mode: "insensitive" } }
			]
		}
		if (bundesland) {
			where.bundesland = { slug: bundesland }
		}

		const orderByMap: Record<string, any> = {
			rating: { avgOverall: "desc" },
			reviews: { reviewCount: "desc" },
			"price-low": { rentMin: "asc" },
			"price-high": { rentMax: "desc" },
			newest: { createdAt: "desc" }
		}

		const dorms = await prisma.dorm.findMany({
			where,
			include: { city: true, bundesland: true },
			orderBy: orderByMap[sort] ?? { avgOverall: "desc" },
			take: limit
		})

		return NextResponse.json(dorms)
	} catch (error) {
		console.error("Error fetching dorms:", error)
		return NextResponse.json({ error: "Fehler beim Laden der Wohnheime" }, { status: 500 })
	}
}
