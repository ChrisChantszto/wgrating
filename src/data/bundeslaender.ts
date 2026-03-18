export interface BundeslandData {
	name: string
	slug: string
	latitude: number
	longitude: number
	capital: string
}

export const BUNDESLAENDER: BundeslandData[] = [
	{ name: "Baden-Württemberg", slug: "baden-wuerttemberg", latitude: 48.6616, longitude: 9.3501, capital: "Stuttgart" },
	{ name: "Bayern", slug: "bayern", latitude: 48.7904, longitude: 11.4979, capital: "München" },
	{ name: "Berlin", slug: "berlin", latitude: 52.5200, longitude: 13.4050, capital: "Berlin" },
	{ name: "Brandenburg", slug: "brandenburg", latitude: 52.4125, longitude: 12.5316, capital: "Potsdam" },
	{ name: "Bremen", slug: "bremen", latitude: 53.0793, longitude: 8.8017, capital: "Bremen" },
	{ name: "Hamburg", slug: "hamburg", latitude: 53.5511, longitude: 9.9937, capital: "Hamburg" },
	{ name: "Hessen", slug: "hessen", latitude: 50.6521, longitude: 9.1624, capital: "Wiesbaden" },
	{ name: "Mecklenburg-Vorpommern", slug: "mecklenburg-vorpommern", latitude: 53.6127, longitude: 12.4296, capital: "Schwerin" },
	{ name: "Niedersachsen", slug: "niedersachsen", latitude: 52.6367, longitude: 9.8451, capital: "Hannover" },
	{ name: "Nordrhein-Westfalen", slug: "nordrhein-westfalen", latitude: 51.4332, longitude: 7.6616, capital: "Düsseldorf" },
	{ name: "Rheinland-Pfalz", slug: "rheinland-pfalz", latitude: 49.9129, longitude: 7.4500, capital: "Mainz" },
	{ name: "Saarland", slug: "saarland", latitude: 49.3964, longitude: 7.0230, capital: "Saarbrücken" },
	{ name: "Sachsen", slug: "sachsen", latitude: 51.1045, longitude: 13.2017, capital: "Dresden" },
	{ name: "Sachsen-Anhalt", slug: "sachsen-anhalt", latitude: 51.9503, longitude: 11.6923, capital: "Magdeburg" },
	{ name: "Schleswig-Holstein", slug: "schleswig-holstein", latitude: 54.2194, longitude: 9.6961, capital: "Kiel" },
	{ name: "Thüringen", slug: "thueringen", latitude: 50.9010, longitude: 11.0348, capital: "Erfurt" }
]

export const RATING_CATEGORIES = [
	{ key: "ratingOverall", label: "Gesamt", icon: "⭐" },
	{ key: "ratingLocation", label: "Lage", icon: "📍" },
	{ key: "ratingRoomQuality", label: "Zimmerqualität", icon: "🛏️" },
	{ key: "ratingPriceValue", label: "Preis-Leistung", icon: "💰" },
	{ key: "ratingInternet", label: "Internet", icon: "📶" },
	{ key: "ratingFacilities", label: "Einrichtungen", icon: "🏗️" },
	{ key: "ratingManagement", label: "Verwaltung", icon: "📋" },
	{ key: "ratingNoise", label: "Lärmpegel", icon: "🔇" },
	{ key: "ratingCommunity", label: "Gemeinschaft", icon: "👥" }
] as const

export type RatingCategoryKey = typeof RATING_CATEGORIES[number]["key"]
