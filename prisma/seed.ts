import "dotenv/config"
import { PrismaClient } from "./generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({
	connectionString: process.env.DATABASE_URL!
})
const prisma = new PrismaClient({ adapter })

const bundeslaender = [
	{ name: "Baden-Württemberg", slug: "baden-wuerttemberg", latitude: 48.6616, longitude: 9.3501 },
	{ name: "Bayern", slug: "bayern", latitude: 48.7904, longitude: 11.4979 },
	{ name: "Berlin", slug: "berlin", latitude: 52.5200, longitude: 13.4050 },
	{ name: "Brandenburg", slug: "brandenburg", latitude: 52.4125, longitude: 12.5316 },
	{ name: "Bremen", slug: "bremen", latitude: 53.0793, longitude: 8.8017 },
	{ name: "Hamburg", slug: "hamburg", latitude: 53.5511, longitude: 9.9937 },
	{ name: "Hessen", slug: "hessen", latitude: 50.6521, longitude: 9.1624 },
	{ name: "Mecklenburg-Vorpommern", slug: "mecklenburg-vorpommern", latitude: 53.6127, longitude: 12.4296 },
	{ name: "Niedersachsen", slug: "niedersachsen", latitude: 52.6367, longitude: 9.8451 },
	{ name: "Nordrhein-Westfalen", slug: "nordrhein-westfalen", latitude: 51.4332, longitude: 7.6616 },
	{ name: "Rheinland-Pfalz", slug: "rheinland-pfalz", latitude: 49.9129, longitude: 7.4500 },
	{ name: "Saarland", slug: "saarland", latitude: 49.3964, longitude: 7.0230 },
	{ name: "Sachsen", slug: "sachsen", latitude: 51.1045, longitude: 13.2017 },
	{ name: "Sachsen-Anhalt", slug: "sachsen-anhalt", latitude: 51.9503, longitude: 11.6923 },
	{ name: "Schleswig-Holstein", slug: "schleswig-holstein", latitude: 54.2194, longitude: 9.6961 },
	{ name: "Thüringen", slug: "thueringen", latitude: 50.9010, longitude: 11.0348 }
]

const cities = [
	{ name: "Stuttgart", slug: "stuttgart", latitude: 48.7758, longitude: 9.1829 },
	{ name: "Heidelberg", slug: "heidelberg", latitude: 49.3988, longitude: 8.6724 },
	{ name: "Freiburg", slug: "freiburg", latitude: 47.9990, longitude: 7.8421 },
	{ name: "Tübingen", slug: "tuebingen", latitude: 48.5216, longitude: 9.0576 },
	{ name: "München", slug: "muenchen", latitude: 48.1351, longitude: 11.5820 },
	{ name: "Nürnberg", slug: "nuernberg", latitude: 49.4521, longitude: 11.0767 },
	{ name: "Berlin", slug: "berlin", latitude: 52.5200, longitude: 13.4050 },
	{ name: "Potsdam", slug: "potsdam", latitude: 52.3906, longitude: 13.0645 },
	{ name: "Bremen", slug: "bremen", latitude: 53.0793, longitude: 8.8017 },
	{ name: "Hamburg", slug: "hamburg", latitude: 53.5511, longitude: 9.9937 },
	{ name: "Frankfurt am Main", slug: "frankfurt", latitude: 50.1109, longitude: 8.6821 },
	{ name: "Hannover", slug: "hannover", latitude: 52.3759, longitude: 9.7320 },
	{ name: "Göttingen", slug: "goettingen", latitude: 51.5413, longitude: 9.9158 },
	{ name: "Köln", slug: "koeln", latitude: 50.9375, longitude: 6.9603 },
	{ name: "Bonn", slug: "bonn", latitude: 50.7374, longitude: 7.0982 },
	{ name: "Aachen", slug: "aachen", latitude: 50.7753, longitude: 6.0839 },
	{ name: "Düsseldorf", slug: "duesseldorf", latitude: 51.2277, longitude: 6.7735 },
	{ name: "Münster", slug: "muenster", latitude: 51.9607, longitude: 7.6261 },
	{ name: "Dresden", slug: "dresden", latitude: 51.0504, longitude: 13.7373 },
	{ name: "Leipzig", slug: "leipzig", latitude: 51.3397, longitude: 12.3731 },
	{ name: "Jena", slug: "jena", latitude: 50.9271, longitude: 11.5892 },
	{ name: "Kiel", slug: "kiel", latitude: 54.3233, longitude: 10.1228 },
	{ name: "Mainz", slug: "mainz", latitude: 49.9929, longitude: 8.2473 },
	{ name: "Saarbrücken", slug: "saarbruecken", latitude: 49.2402, longitude: 6.9969 },
	{ name: "Magdeburg", slug: "magdeburg", latitude: 52.1205, longitude: 11.6276 },
	{ name: "Rostock", slug: "rostock", latitude: 54.0924, longitude: 12.0991 },
	{ name: "Karlsruhe", slug: "karlsruhe", latitude: 49.0069, longitude: 8.4037 }
]

interface DormSeed {
	name: string
	slug: string
	address: string
	zipCode: string
	latitude: number
	longitude: number
	operator: string
	website: string | null
	totalPlaces: number | null
	roomTypes: string[]
	rentMin: number | null
	rentMax: number | null
	amenities: string[]
	bundeslandSlug: string
	citySlug: string
}

const dorms: DormSeed[] = [
	// Baden-Württemberg
	{
		name: "Studentenwohnheim Allmandring",
		slug: "studentenwohnheim-allmandring-stuttgart",
		address: "Allmandring 4",
		zipCode: "70569",
		latitude: 48.7425, longitude: 9.0987,
		operator: "Studierendenwerk Stuttgart",
		website: "https://www.studierendenwerk-stuttgart.de/wohnen",
		totalPlaces: 320,
		roomTypes: ["Einzelzimmer", "Apartment"],
		rentMin: 270, rentMax: 430,
		amenities: ["Internet", "Waschmaschine", "Fahrradkeller", "Gemeinschaftsraum"],
		bundeslandSlug: "baden-wuerttemberg", citySlug: "stuttgart"
	},
	{
		name: "Studentendorf Waldhäuser Ost",
		slug: "waldhaeuser-ost-tuebingen",
		address: "Waldhäuser Straße 16",
		zipCode: "72076",
		latitude: 48.5356, longitude: 9.0543,
		operator: "Studierendenwerk Tübingen-Hohenheim",
		website: "https://www.my-stuwe.de/wohnen/",
		totalPlaces: 1400,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 220, rentMax: 380,
		amenities: ["Internet", "Waschmaschine", "Kantine", "Sportplatz", "Fahrradkeller"],
		bundeslandSlug: "baden-wuerttemberg", citySlug: "tuebingen"
	},
	{
		name: "Wohnheim Handschuhsheimer Feld",
		slug: "handschuhsheimer-feld-heidelberg",
		address: "Im Neuenheimer Feld 684",
		zipCode: "69120",
		latitude: 49.4178, longitude: 8.6671,
		operator: "Studierendenwerk Heidelberg",
		website: "https://www.stw.uni-heidelberg.de/",
		totalPlaces: 500,
		roomTypes: ["Einzelzimmer", "Doppelzimmer", "WG-Zimmer"],
		rentMin: 250, rentMax: 420,
		amenities: ["Internet", "Waschmaschine", "Gemeinschaftsküche", "Lernraum"],
		bundeslandSlug: "baden-wuerttemberg", citySlug: "heidelberg"
	},
	{
		name: "Studentenwohnheim Stusie",
		slug: "stusie-freiburg",
		address: "Sundgauallee 11",
		zipCode: "79114",
		latitude: 47.9913, longitude: 7.8154,
		operator: "Studierendenwerk Freiburg",
		website: "https://www.swfr.de/wohnen",
		totalPlaces: 600,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 240, rentMax: 400,
		amenities: ["Internet", "Waschmaschine", "Bar", "Gemeinschaftsraum", "Garten"],
		bundeslandSlug: "baden-wuerttemberg", citySlug: "freiburg"
	},
	{
		name: "Wohnheim HaDiKo",
		slug: "hadiko-karlsruhe",
		address: "Hans-Dickmann-Kolleg, Klosterweg 28",
		zipCode: "76131",
		latitude: 49.0126, longitude: 8.4210,
		operator: "Studierendenwerk Karlsruhe",
		website: null,
		totalPlaces: 800,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 200, rentMax: 350,
		amenities: ["Internet", "Waschmaschine", "Sportraum", "Musikraum", "Gemeinschaftsraum"],
		bundeslandSlug: "baden-wuerttemberg", citySlug: "karlsruhe"
	},
	// Bayern
	{
		name: "Studentenstadt Freimann",
		slug: "studentenstadt-freimann-muenchen",
		address: "Christoph-Probst-Straße 12",
		zipCode: "80805",
		latitude: 48.1878, longitude: 11.5903,
		operator: "Studierendenwerk München",
		website: "https://www.studierendenwerk-muenchen-oberbayern.de",
		totalPlaces: 2500,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment", "Familienwohnung"],
		rentMin: 300, rentMax: 550,
		amenities: ["Internet", "Waschmaschine", "Kantine", "Bibliothek", "Sportplatz", "Bar"],
		bundeslandSlug: "bayern", citySlug: "muenchen"
	},
	{
		name: "Wohnanlage Olympiadorf",
		slug: "olympiadorf-muenchen",
		address: "Helene-Mayer-Ring 9",
		zipCode: "80809",
		latitude: 48.1810, longitude: 11.5536,
		operator: "Studierendenwerk München",
		website: "https://www.studierendenwerk-muenchen-oberbayern.de",
		totalPlaces: 1800,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 280, rentMax: 500,
		amenities: ["Internet", "Waschmaschine", "Schwimmbad", "Sportplatz", "Kino"],
		bundeslandSlug: "bayern", citySlug: "muenchen"
	},
	{
		name: "Wohnheim Nürnberg Bärenschanze",
		slug: "baerenschanze-nuernberg",
		address: "Bärenschanzstraße 24",
		zipCode: "90429",
		latitude: 49.4558, longitude: 11.0623,
		operator: "Studierendenwerk Erlangen-Nürnberg",
		website: null,
		totalPlaces: 200,
		roomTypes: ["Einzelzimmer", "Apartment"],
		rentMin: 230, rentMax: 380,
		amenities: ["Internet", "Waschmaschine", "Gemeinschaftsküche"],
		bundeslandSlug: "bayern", citySlug: "nuernberg"
	},
	// Berlin
	{
		name: "Studentendorf Schlachtensee",
		slug: "schlachtensee-berlin",
		address: "Wasgenstraße 75",
		zipCode: "14129",
		latitude: 52.4414, longitude: 13.2128,
		operator: "Studierendenwerk Berlin",
		website: "https://www.stw.berlin/wohnen",
		totalPlaces: 900,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 260, rentMax: 450,
		amenities: ["Internet", "Waschmaschine", "Gemeinschaftsraum", "Garten", "See-Nähe"],
		bundeslandSlug: "berlin", citySlug: "berlin"
	},
	{
		name: "Wohnheim Siegmunds Hof",
		slug: "siegmunds-hof-berlin",
		address: "Siegmunds Hof 2",
		zipCode: "10555",
		latitude: 52.5201, longitude: 13.3359,
		operator: "Studierendenwerk Berlin",
		website: "https://www.stw.berlin/wohnen",
		totalPlaces: 1200,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 280, rentMax: 420,
		amenities: ["Internet", "Waschmaschine", "Tiergarten-Nähe", "Gemeinschaftsraum"],
		bundeslandSlug: "berlin", citySlug: "berlin"
	},
	{
		name: "Wohnheim Franz-Mehring-Platz",
		slug: "franz-mehring-platz-berlin",
		address: "Franz-Mehring-Platz 2",
		zipCode: "10243",
		latitude: 52.5109, longitude: 13.4302,
		operator: "Studierendenwerk Berlin",
		website: "https://www.stw.berlin/wohnen",
		totalPlaces: 400,
		roomTypes: ["Einzelzimmer", "Apartment"],
		rentMin: 300, rentMax: 480,
		amenities: ["Internet", "Waschmaschine", "Zentral gelegen", "Gemeinschaftsraum"],
		bundeslandSlug: "berlin", citySlug: "berlin"
	},
	// Hamburg
	{
		name: "Wohnanlage Harburg",
		slug: "harburg-hamburg",
		address: "Schwarzenbergstraße 93",
		zipCode: "21073",
		latitude: 53.4605, longitude: 9.9702,
		operator: "Studierendenwerk Hamburg",
		website: "https://www.studierendenwerk-hamburg.de/wohnen",
		totalPlaces: 350,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 270, rentMax: 440,
		amenities: ["Internet", "Waschmaschine", "TUHH-Nähe", "Gemeinschaftsraum"],
		bundeslandSlug: "hamburg", citySlug: "hamburg"
	},
	// NRW
	{
		name: "Studierendenwohnheim Efferen",
		slug: "efferen-koeln",
		address: "Robert-Koch-Straße 44",
		zipCode: "50354",
		latitude: 50.9123, longitude: 6.8967,
		operator: "Kölner Studierendenwerk",
		website: "https://www.kstw.de/wohnen",
		totalPlaces: 500,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 240, rentMax: 420,
		amenities: ["Internet", "Waschmaschine", "Gemeinschaftsküche", "Fahrradkeller"],
		bundeslandSlug: "nordrhein-westfalen", citySlug: "koeln"
	},
	{
		name: "Wohnheim Vetterstraße",
		slug: "vetterstrasse-aachen",
		address: "Vetterstraße 12",
		zipCode: "52074",
		latitude: 50.7798, longitude: 6.0638,
		operator: "Studierendenwerk Aachen",
		website: null,
		totalPlaces: 300,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 220, rentMax: 360,
		amenities: ["Internet", "Waschmaschine", "RWTH-Nähe"],
		bundeslandSlug: "nordrhein-westfalen", citySlug: "aachen"
	},
	{
		name: "Wohnheim Am Hawerkamp",
		slug: "hawerkamp-muenster",
		address: "Am Hawerkamp 31",
		zipCode: "48155",
		latitude: 51.9531, longitude: 7.6382,
		operator: "Studierendenwerk Münster",
		website: null,
		totalPlaces: 250,
		roomTypes: ["Einzelzimmer", "Apartment"],
		rentMin: 230, rentMax: 380,
		amenities: ["Internet", "Waschmaschine", "Fahrradkeller", "Gemeinschaftsraum"],
		bundeslandSlug: "nordrhein-westfalen", citySlug: "muenster"
	},
	// Hessen
	{
		name: "Studentenwohnheim Bockenheim",
		slug: "bockenheim-frankfurt",
		address: "Bockenheimer Landstraße 133",
		zipCode: "60325",
		latitude: 50.1179, longitude: 8.6573,
		operator: "Studierendenwerk Frankfurt",
		website: null,
		totalPlaces: 400,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 280, rentMax: 480,
		amenities: ["Internet", "Waschmaschine", "Zentral gelegen"],
		bundeslandSlug: "hessen", citySlug: "frankfurt"
	},
	// Sachsen
	{
		name: "Wohnheim Wundtstraße",
		slug: "wundtstrasse-dresden",
		address: "Wundtstraße 1",
		zipCode: "01217",
		latitude: 51.0297, longitude: 13.7263,
		operator: "Studierendenwerk Dresden",
		website: "https://www.studentenwerk-dresden.de/wohnen/",
		totalPlaces: 700,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 180, rentMax: 290,
		amenities: ["Internet", "Waschmaschine", "TU Dresden-Nähe", "Gemeinschaftsraum", "Lernraum"],
		bundeslandSlug: "sachsen", citySlug: "dresden"
	},
	{
		name: "Wohnheim Straße des 18. Oktober",
		slug: "strasse-18-oktober-leipzig",
		address: "Straße des 18. Oktober 23",
		zipCode: "04103",
		latitude: 51.3378, longitude: 12.3882,
		operator: "Studierendenwerk Leipzig",
		website: null,
		totalPlaces: 500,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 190, rentMax: 310,
		amenities: ["Internet", "Waschmaschine", "Uni-Nähe", "Gemeinschaftsküche"],
		bundeslandSlug: "sachsen", citySlug: "leipzig"
	},
	// Niedersachsen
	{
		name: "Wohnheim Callinstraße",
		slug: "callinstrasse-hannover",
		address: "Callinstraße 25",
		zipCode: "30167",
		latitude: 52.3847, longitude: 9.7195,
		operator: "Studierendenwerk Hannover",
		website: null,
		totalPlaces: 350,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 220, rentMax: 360,
		amenities: ["Internet", "Waschmaschine", "Leibniz Uni-Nähe"],
		bundeslandSlug: "niedersachsen", citySlug: "hannover"
	},
	{
		name: "Wohnheim Kreuzbergring",
		slug: "kreuzbergring-goettingen",
		address: "Kreuzbergring 12",
		zipCode: "37075",
		latitude: 51.5431, longitude: 9.9299,
		operator: "Studierendenwerk Göttingen",
		website: null,
		totalPlaces: 200,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 200, rentMax: 320,
		amenities: ["Internet", "Waschmaschine", "Campus-Nähe", "Gemeinschaftsraum"],
		bundeslandSlug: "niedersachsen", citySlug: "goettingen"
	},
	// Thüringen
	{
		name: "Wohnheim Ernst-Abbe-Platz",
		slug: "ernst-abbe-platz-jena",
		address: "Ernst-Abbe-Platz 5",
		zipCode: "07743",
		latitude: 50.9287, longitude: 11.5818,
		operator: "Studierendenwerk Thüringen",
		website: null,
		totalPlaces: 250,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 175, rentMax: 280,
		amenities: ["Internet", "Waschmaschine", "Zentral gelegen", "Gemeinschaftsraum"],
		bundeslandSlug: "thueringen", citySlug: "jena"
	},
	// Schleswig-Holstein
	{
		name: "Wohnheim Olshausenstraße",
		slug: "olshausenstrasse-kiel",
		address: "Olshausenstraße 40",
		zipCode: "24118",
		latitude: 54.3390, longitude: 10.1218,
		operator: "Studierendenwerk Schleswig-Holstein",
		website: null,
		totalPlaces: 300,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 210, rentMax: 350,
		amenities: ["Internet", "Waschmaschine", "CAU-Nähe", "Fahrradkeller"],
		bundeslandSlug: "schleswig-holstein", citySlug: "kiel"
	},
	// Rheinland-Pfalz
	{
		name: "Wohnheim Inter I",
		slug: "inter-1-mainz",
		address: "Jakob-Welder-Weg 8",
		zipCode: "55128",
		latitude: 49.9913, longitude: 8.2399,
		operator: "Studierendenwerk Mainz",
		website: null,
		totalPlaces: 400,
		roomTypes: ["Einzelzimmer", "Apartment"],
		rentMin: 230, rentMax: 380,
		amenities: ["Internet", "Waschmaschine", "Uni-Nähe", "Gemeinschaftsraum", "Lernraum"],
		bundeslandSlug: "rheinland-pfalz", citySlug: "mainz"
	},
	// Saarland
	{
		name: "Wohnheim Waldhaus",
		slug: "waldhaus-saarbruecken",
		address: "Waldhaus, Universität",
		zipCode: "66123",
		latitude: 49.2563, longitude: 7.0408,
		operator: "Studierendenwerk Saarland",
		website: null,
		totalPlaces: 250,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 190, rentMax: 300,
		amenities: ["Internet", "Waschmaschine", "Uni-Campus", "Wald-Nähe"],
		bundeslandSlug: "saarland", citySlug: "saarbruecken"
	},
	// Brandenburg
	{
		name: "Wohnheim Stahnsdorfer Straße",
		slug: "stahnsdorfer-strasse-potsdam",
		address: "Stahnsdorfer Straße 140",
		zipCode: "14482",
		latitude: 52.3826, longitude: 13.0690,
		operator: "Studierendenwerk Potsdam",
		website: null,
		totalPlaces: 350,
		roomTypes: ["Einzelzimmer", "WG-Zimmer", "Apartment"],
		rentMin: 210, rentMax: 360,
		amenities: ["Internet", "Waschmaschine", "Uni Potsdam-Nähe", "Garten"],
		bundeslandSlug: "brandenburg", citySlug: "potsdam"
	},
	// Bremen
	{
		name: "Wohnheim Teerhof",
		slug: "teerhof-bremen",
		address: "Am Teerhof 12",
		zipCode: "28199",
		latitude: 53.0721, longitude: 8.7999,
		operator: "Studierendenwerk Bremen",
		website: null,
		totalPlaces: 180,
		roomTypes: ["Apartment", "WG-Zimmer"],
		rentMin: 240, rentMax: 400,
		amenities: ["Internet", "Waschmaschine", "Zentral gelegen", "Weser-Nähe"],
		bundeslandSlug: "bremen", citySlug: "bremen"
	},
	// Sachsen-Anhalt
	{
		name: "Wohnheim Hohepfortestraße",
		slug: "hohepfortestrasse-magdeburg",
		address: "Hohepfortestraße 64",
		zipCode: "39106",
		latitude: 52.1264, longitude: 11.6362,
		operator: "Studierendenwerk Magdeburg",
		website: null,
		totalPlaces: 300,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 170, rentMax: 270,
		amenities: ["Internet", "Waschmaschine", "OvGU-Nähe"],
		bundeslandSlug: "sachsen-anhalt", citySlug: "magdeburg"
	},
	// Mecklenburg-Vorpommern
	{
		name: "Wohnheim Max-Planck-Straße",
		slug: "max-planck-strasse-rostock",
		address: "Max-Planck-Straße 2",
		zipCode: "18059",
		latitude: 54.0770, longitude: 12.1088,
		operator: "Studierendenwerk Rostock-Wismar",
		website: null,
		totalPlaces: 250,
		roomTypes: ["Einzelzimmer", "WG-Zimmer"],
		rentMin: 185, rentMax: 290,
		amenities: ["Internet", "Waschmaschine", "Uni Rostock-Nähe", "Strand-Nähe"],
		bundeslandSlug: "mecklenburg-vorpommern", citySlug: "rostock"
	}
]

const sampleReviews = [
	{
		dormSlug: "studentenstadt-freimann-muenchen",
		reviews: [
			{
				authorName: "MaxM",
				roomType: "WG-Zimmer",
				moveInYear: 2024,
				duration: "2 Semester",
				ratingOverall: 4, ratingLocation: 3, ratingRoomQuality: 4,
				ratingPriceValue: 4, ratingInternet: 5, ratingFacilities: 4,
				ratingManagement: 3, ratingNoise: 3, ratingCommunity: 5,
				comment: "Die Studentenstadt ist eine eigene kleine Welt. Die Gemeinschaft ist fantastisch — es gibt immer Events, Partys und Aktivitäten. Die Zimmer sind okay, nicht luxuriös aber funktional. Das Internet ist überraschend schnell.",
				pros: "Tolle Gemeinschaft, schnelles Internet, viele Events und Clubs",
				cons: "Kann laut sein am Wochenende, Verwaltung manchmal langsam",
				tips: "Bewirb dich früh! Die Warteliste ist lang. Zimmer im Neubau sind besser als im Altbau."
			},
			{
				authorName: "SarahK",
				roomType: "Apartment",
				moveInYear: 2023,
				duration: "1 Jahr",
				ratingOverall: 4, ratingLocation: 3, ratingRoomQuality: 4,
				ratingPriceValue: 5, ratingInternet: 4, ratingFacilities: 4,
				ratingManagement: 4, ratingNoise: 2, ratingCommunity: 5,
				comment: "Für München ist das Preis-Leistung-Verhältnis unschlagbar. Mein Apartment war klein aber hatte alles was man braucht. Die Lage ist nicht zentral, aber die U-Bahn ist direkt vor der Tür.",
				pros: "Unschlagbarer Preis für München, gute Anbindung, starke Community",
				cons: "Nicht zentral, Wände sind dünn, Wochenende kann laut werden",
				tips: "Nimm ein Apartment wenn möglich — WG-Zulosung ist Glückssache. Die Kneipe im Haus ist super zum Leute kennenlernen."
			}
		]
	},
	{
		dormSlug: "schlachtensee-berlin",
		reviews: [
			{
				authorName: "AnnaB",
				roomType: "WG-Zimmer",
				moveInYear: 2024,
				duration: "2 Semester",
				ratingOverall: 5, ratingLocation: 4, ratingRoomQuality: 4,
				ratingPriceValue: 5, ratingInternet: 4, ratingFacilities: 4,
				ratingManagement: 4, ratingNoise: 5, ratingCommunity: 5,
				comment: "Absoluter Traum! Das Studentendorf liegt direkt am Schlachtensee — perfekt zum Joggen und Schwimmen im Sommer. Die WGs sind gut organisiert und die Community ist super international.",
				pros: "See-Lage, internationale Community, ruhig, grün, günstig für Berlin",
				cons: "Etwas abgelegen vom Stadtzentrum, S-Bahn fährt nicht so oft spätabends",
				tips: "Im Sommer unbedingt den Grillplatz am See nutzen! Die Fahrrad-Werkstatt im Dorf ist auch super."
			}
		]
	},
	{
		dormSlug: "wundtstrasse-dresden",
		reviews: [
			{
				authorName: "TobiasR",
				roomType: "Einzelzimmer",
				moveInYear: 2024,
				duration: "1 Jahr",
				ratingOverall: 4, ratingLocation: 5, ratingRoomQuality: 3,
				ratingPriceValue: 5, ratingInternet: 4, ratingFacilities: 3,
				ratingManagement: 4, ratingNoise: 3, ratingCommunity: 4,
				comment: "Super Lage direkt neben der TU Dresden. Die Miete ist ein Traum verglichen mit Westdeutschland. Die Zimmer sind etwas älter aber sauber und funktional. Gemeinschaftsküchen könnten besser sein.",
				pros: "Extrem günstig, perfekte Lage zur Uni, nette Nachbarn",
				cons: "Gebäude etwas in die Jahre gekommen, Gemeinschaftsküchen manchmal schmutzig",
				tips: "Hol dir ein Fahrrad — damit bist du in 5 Minuten an der Uni und in 10 in der Altstadt."
			}
		]
	},
	{
		dormSlug: "waldhaeuser-ost-tuebingen",
		reviews: [
			{
				authorName: "LenaW",
				roomType: "WG-Zimmer",
				moveInYear: 2023,
				duration: "2 Jahre",
				ratingOverall: 4, ratingLocation: 3, ratingRoomQuality: 4,
				ratingPriceValue: 4, ratingInternet: 4, ratingFacilities: 4,
				ratingManagement: 3, ratingNoise: 4, ratingCommunity: 5,
				comment: "WHO ist legendär in Tübingen. Die Community ist unglaublich — es gibt Sportgruppen, Filmabende, Stammtische und sogar eine eigene Bar. Die Lage ist auf dem Berg, also braucht man Kondition oder einen guten Bus.",
				pros: "Legendäre Community, eigene Bar, viele Aktivitäten, gutes Preis-Leistung",
				cons: "Auf dem Berg (viele Stufen!), Bus fährt nicht so oft abends",
				tips: "Die Community lebt von Engagement — mach mit bei den AGs! Der Bus 5 fährt direkt in die Stadt."
			}
		]
	},
	{
		dormSlug: "vetterstrasse-aachen",
		reviews: [
			{
				authorName: "Anonym",
				roomType: "Einzelzimmer",
				moveInYear: 2024,
				duration: "1 Semester",
				ratingOverall: 3, ratingLocation: 5, ratingRoomQuality: 3,
				ratingPriceValue: 4, ratingInternet: 3, ratingFacilities: 3,
				ratingManagement: 2, ratingNoise: 3, ratingCommunity: 3,
				comment: "Lage ist top — direkt neben der RWTH. Zimmer sind okay, nichts Besonderes. Die Verwaltung reagiert sehr langsam auf Reparaturanfragen. Internet könnte schneller sein für eine Technik-Uni.",
				pros: "Perfekte Lage zur RWTH, günstige Miete",
				cons: "Verwaltung sehr langsam, Internet mittelmäßig, Gebäude etwas alt",
				tips: "Für Internet-Probleme direkt beim AStA melden, nicht beim Studierendenwerk — geht schneller."
			}
		]
	}
]

const seed = async () => {
	console.log("Seeding database...")

	// Clear existing data
	await prisma.review.deleteMany()
	await prisma.dorm.deleteMany()
	await prisma.city.deleteMany()
	await prisma.bundesland.deleteMany()

	// Seed Bundesländer
	const blMap: Record<string, string> = {}
	for (const bl of bundeslaender) {
		const created = await prisma.bundesland.create({ data: bl })
		blMap[bl.slug] = created.id
	}
	console.log(`  Created ${bundeslaender.length} Bundesländer`)

	// Seed Cities
	const cityMap: Record<string, string> = {}
	for (const city of cities) {
		const created = await prisma.city.create({ data: city })
		cityMap[city.slug] = created.id
	}
	console.log(`  Created ${cities.length} Cities`)

	// Seed Dorms
	const dormMap: Record<string, string> = {}
	for (const dorm of dorms) {
		const { bundeslandSlug, citySlug, ...dormData } = dorm
		const created = await prisma.dorm.create({
			data: {
				...dormData,
				bundeslandId: blMap[bundeslandSlug],
				cityId: cityMap[citySlug]
			}
		})
		dormMap[dorm.slug] = created.id
	}
	console.log(`  Created ${dorms.length} Dorms`)

	// Seed Reviews
	let reviewCount = 0
	for (const { dormSlug, reviews } of sampleReviews) {
		const dormId = dormMap[dormSlug]
		if (!dormId) continue

		for (const review of reviews) {
			await prisma.review.create({
				data: { ...review, dormId }
			})
			reviewCount++
		}

		// Update dorm averages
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
	}
	console.log(`  Created ${reviewCount} Reviews`)

	console.log("Seeding complete!")
}

seed()
	.catch((e) => {
		console.error("Seeding error:", e)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
	})
