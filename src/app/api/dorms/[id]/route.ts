import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const GET = async (
	_request: NextRequest,
	{ params }: { params: Promise<{ id: string }> }
) => {
	try {
		const { id } = await params
		const dorm = await prisma.dorm.findUnique({
			where: { slug: id },
			include: {
				city: true,
				bundesland: true,
				reviews: {
					orderBy: { createdAt: "desc" }
				}
			}
		})

		if (!dorm) {
			return NextResponse.json({ error: "Wohnheim nicht gefunden" }, { status: 404 })
		}

		return NextResponse.json(dorm)
	} catch (error) {
		console.error("Error fetching dorm:", error)
		return NextResponse.json({ error: "Fehler beim Laden des Wohnheims" }, { status: 500 })
	}
}
