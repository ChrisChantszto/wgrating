import type { Metadata } from "next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
	title: "BewerteMeinStudentenwohnheim - Studentenwohnheime in Deutschland bewerten",
	description: "Finde und bewerte Studentenwohnheime in ganz Deutschland. Echte Bewertungen von echten Studierenden."
}

const RootLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<html lang="de">
			<head>
				<link
					rel="stylesheet"
					href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
					integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
					crossOrigin=""
				/>
			</head>
			<body className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
				<Header />
				<main className="flex-1">{children}</main>
				<Footer />
			</body>
		</html>
	)
}

export default RootLayout
