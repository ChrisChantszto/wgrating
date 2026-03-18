import Link from "next/link"
import { BUNDESLAENDER } from "@/data/bundeslaender"
import { GermanyMapWrapper } from "@/components/germany-map-wrapper"

const HomePage = () => {
	return (
		<div>
			{/* Hero */}
			<section className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
					<div className="text-center max-w-3xl mx-auto">
						<h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
							Finde dein perfektes
							<span className="block text-accent-400">Studentenwohnheim</span>
						</h1>
						<p className="text-lg md:text-xl text-primary-100 mb-8 leading-relaxed">
							Echte Bewertungen von echten Studierenden. Vergleiche Wohnheime in ganz
							Deutschland — von Miete bis WLAN-Geschwindigkeit.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Link
								href="/dorms"
								className="bg-white text-primary-700 px-8 py-3 rounded-xl font-bold text-lg hover:bg-primary-50 transition-colors shadow-lg"
							>
								Wohnheime durchsuchen
							</Link>
							<Link
								href="/dorms#review"
								className="border-2 border-white text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
							>
								Bewertung schreiben
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* Stats */}
			<section className="bg-white border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
						<div>
							<p className="text-3xl font-bold text-primary-600">16</p>
							<p className="text-sm text-gray-500 mt-1">Bundesländer</p>
						</div>
						<div>
							<p className="text-3xl font-bold text-primary-600">1.100+</p>
							<p className="text-sm text-gray-500 mt-1">Wohnheime gelistet</p>
						</div>
						<div>
							<p className="text-3xl font-bold text-primary-600">9</p>
							<p className="text-sm text-gray-500 mt-1">Bewertungskategorien</p>
						</div>
						<div>
							<p className="text-3xl font-bold text-primary-600">100%</p>
							<p className="text-sm text-gray-500 mt-1">Von Studierenden</p>
						</div>
					</div>
				</div>
			</section>

			{/* Map Section */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="text-center mb-8">
					<h2 className="text-3xl font-bold text-gray-900 mb-2">
						Wohnheime nach Bundesland
					</h2>
					<p className="text-gray-600">
						Klicke auf ein Bundesland, um die Wohnheime dort zu sehen
					</p>
				</div>
				<GermanyMapWrapper />
			</section>

			{/* Bundesland Grid */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
				<h2 className="text-2xl font-bold text-gray-900 mb-6">Alle Bundesländer</h2>
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
					{BUNDESLAENDER.map((bl) => (
						<Link
							key={bl.slug}
							href={`/bundesland/${bl.slug}`}
							className="bg-white rounded-xl border border-gray-200 p-4 hover:border-primary-300 hover:shadow-md transition-all group text-center"
						>
							<h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
								{bl.name}
							</h3>
							<p className="text-sm text-gray-500 mt-1">{bl.capital}</p>
						</Link>
					))}
				</div>
			</section>

			{/* How It Works */}
			<section className="bg-white border-t">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
					<h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
						So funktioniert&apos;s
					</h2>
					<div className="grid md:grid-cols-3 gap-8">
						<div className="text-center">
							<div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
								<span className="text-3xl">🔍</span>
							</div>
							<h3 className="font-bold text-lg mb-2">1. Suche</h3>
							<p className="text-gray-600">
								Durchsuche Wohnheime nach Stadt, Bundesland oder filtere nach Preis und Bewertung.
							</p>
						</div>
						<div className="text-center">
							<div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
								<span className="text-3xl">📖</span>
							</div>
							<h3 className="font-bold text-lg mb-2">2. Vergleiche</h3>
							<p className="text-gray-600">
								Lies ehrliche Bewertungen und vergleiche Wohnheime anhand von 9 Kategorien.
							</p>
						</div>
						<div className="text-center">
							<div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
								<span className="text-3xl">✍️</span>
							</div>
							<h3 className="font-bold text-lg mb-2">3. Bewerte</h3>
							<p className="text-gray-600">
								Teile deine eigene Erfahrung und hilf anderen Studierenden bei der Wohnungssuche.
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default HomePage
