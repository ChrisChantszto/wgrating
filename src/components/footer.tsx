import Link from "next/link"

export const Footer = () => {
	return (
		<footer className="bg-gray-900 text-gray-300 mt-16">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					<div>
						<h3 className="text-white font-bold text-lg mb-3">🏠 BewerteMeinWohnheim</h3>
						<p className="text-sm text-gray-400 leading-relaxed">
							Die Plattform für ehrliche Bewertungen von Studentenwohnheimen in Deutschland.
							Von Studierenden, für Studierende.
						</p>
					</div>
					<div>
						<h4 className="text-white font-semibold mb-3">Navigation</h4>
						<ul className="space-y-2 text-sm">
							<li><Link href="/dorms" className="hover:text-white transition-colors">Alle Wohnheime</Link></li>
							<li><Link href="/dorms?sort=top" className="hover:text-white transition-colors">Top Bewertet</Link></li>
							<li><Link href="/dorms?sort=newest" className="hover:text-white transition-colors">Neueste Bewertungen</Link></li>
						</ul>
					</div>
					<div>
						<h4 className="text-white font-semibold mb-3">Ressourcen</h4>
						<ul className="space-y-2 text-sm">
							<li>
								<a href="https://www.daad.de/en/studying-in-germany/living-in-germany/accommodation-finder/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
									DAAD Wohnheimfinder
								</a>
							</li>
							<li>
								<a href="https://www.studierendenwerke.de/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
									Deutsches Studierendenwerk
								</a>
							</li>
						</ul>
					</div>
				</div>
				<div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
					<p>© {new Date().getFullYear()} BewerteMeinStudentenwohnheim. Alle Bewertungen stammen von echten Studierenden.</p>
				</div>
			</div>
		</footer>
	)
}
