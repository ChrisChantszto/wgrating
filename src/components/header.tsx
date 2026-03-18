import Link from "next/link"

export const Header = () => {
	return (
		<header className="bg-white border-b border-gray-200 sticky top-0 z-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					<Link href="/" className="flex items-center gap-2">
						<span className="text-2xl">🏠</span>
						<span className="text-xl font-bold text-primary-700">
							BewerteMein<span className="text-primary-500">Wohnheim</span>
						</span>
					</Link>

					<nav className="hidden sm:flex items-center gap-6">
						<Link
							href="/dorms"
							className="text-gray-600 hover:text-primary-600 font-medium transition-colors"
						>
							Alle Wohnheime
						</Link>
						<Link
							href="/dorms?sort=top"
							className="text-gray-600 hover:text-primary-600 font-medium transition-colors"
						>
							Top Bewertet
						</Link>
						<Link
							href="/dorms#review"
							className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
						>
							Bewertung schreiben
						</Link>
					</nav>

					<button className="sm:hidden p-2 text-gray-600" aria-label="Menu">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					</button>
				</div>
			</div>
		</header>
	)
}
