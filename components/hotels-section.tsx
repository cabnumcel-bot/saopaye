"use client";

import { useState } from "react";

type Lang = "fr" | "en" | "ar";
type L3 = { fr: string; en: string; ar: string };

type Country = {
  flag: string;
  name: L3;
  capital: string;
  cities: string[];
};

const f = (fr: string, en: string, ar: string): L3 => ({ fr, en, ar });

const centralAfrica: Country[] = [
  {
    flag: "\u{1F1F9}\u{1F1E9}",
    name: f("Tchad", "Chad", "تشاد"),
    capital: "N'Djamena",
    cities: ["N'Djamena", "Abéché", "Mongo", "Bongor", "Moundou", "Doba", "Koumra", "Sarh"],
  },
  {
    flag: "\u{1F1E8}\u{1F1F2}",
    name: f("Cameroun", "Cameroon", "الكاميرون"),
    capital: "Yaoundé",
    cities: ["Yaoundé", "Douala", "Garoua", "Ngaoundéré", "Bamenda"],
  },
  {
    flag: "\u{1F1E8}\u{1F1EB}",
    name: f("Centrafrique", "Central African Republic", "أفريقيا الوسطى"),
    capital: "Bangui",
    cities: ["Bangui", "Bimbo", "Berbérati", "Bambari", "Bouar"],
  },
  {
    flag: "\u{1F1E8}\u{1F1EC}",
    name: f("Congo", "Congo", "الكونغو"),
    capital: "Brazzaville",
    cities: ["Brazzaville", "Pointe-Noire", "Dolisie", "Nkayi", "Owando"],
  },
  {
    flag: "\u{1F1E8}\u{1F1E9}",
    name: f("RDC", "DR Congo", "الكونغو الديمقراطية"),
    capital: "Kinshasa",
    cities: ["Kinshasa", "Lubumbashi", "Goma", "Mbuji-Mayi", "Kisangani"],
  },
  {
    flag: "\u{1F1EC}\u{1F1E6}",
    name: f("Gabon", "Gabon", "الغابون"),
    capital: "Libreville",
    cities: ["Libreville", "Port-Gentil", "Franceville", "Oyem", "Lambaréné"],
  },
  {
    flag: "\u{1F1EC}\u{1F1F6}",
    name: f("Guinée équatoriale", "Equatorial Guinea", "غينيا الاستوائية"),
    capital: "Malabo",
    cities: ["Malabo", "Bata", "Ebebiyín", "Mongomo", "Luba"],
  },
  {
    flag: "\u{1F1F8}\u{1F1F9}",
    name: f("Sao Tomé-et-Principe", "São Tomé and Príncipe", "ساو تومي وبرينسيب"),
    capital: "São Tomé",
    cities: ["São Tomé", "Santo António", "Neves", "Santana", "Trindade"],
  },
];

const westAfrica: Country[] = [
  {
    flag: "\u{1F1E7}\u{1F1EF}",
    name: f("Bénin", "Benin", "بنين"),
    capital: "Porto-Novo",
    cities: ["Cotonou", "Porto-Novo", "Parakou", "Abomey-Calavi", "Djougou"],
  },
  {
    flag: "\u{1F1E7}\u{1F1EB}",
    name: f("Burkina Faso", "Burkina Faso", "بوركينا فاسو"),
    capital: "Ouagadougou",
    cities: ["Ouagadougou", "Bobo-Dioulasso", "Koudougou", "Banfora", "Ouahigouya"],
  },
  {
    flag: "\u{1F1E8}\u{1F1EE}",
    name: f("Côte d'Ivoire", "Côte d'Ivoire", "كوت ديفوار"),
    capital: "Yamoussoukro",
    cities: ["Abidjan", "Yamoussoukro", "Bouaké", "San-Pédro", "Korhogo"],
  },
  {
    flag: "\u{1F1EC}\u{1F1F2}",
    name: f("Gambie", "Gambia", "غامبيا"),
    capital: "Banjul",
    cities: ["Banjul", "Serekunda", "Brikama", "Bakau", "Farafenni"],
  },
  {
    flag: "\u{1F1EC}\u{1F1ED}",
    name: f("Ghana", "Ghana", "غانا"),
    capital: "Accra",
    cities: ["Accra", "Kumasi", "Tamale", "Takoradi", "Cape Coast"],
  },
  {
    flag: "\u{1F1EC}\u{1F1F3}",
    name: f("Guinée", "Guinea", "غينيا"),
    capital: "Conakry",
    cities: ["Conakry", "Kankan", "Kindia", "Labé", "Nzérékoré"],
  },
  {
    flag: "\u{1F1EC}\u{1F1FC}",
    name: f("Guinée-Bissau", "Guinea-Bissau", "غينيا بيساو"),
    capital: "Bissau",
    cities: ["Bissau", "Bafatá", "Gabú", "Bolama", "Cacheu"],
  },
  {
    flag: "\u{1F1F1}\u{1F1F7}",
    name: f("Liberia", "Liberia", "ليبيريا"),
    capital: "Monrovia",
    cities: ["Monrovia", "Gbarnga", "Buchanan", "Kakata", "Harper"],
  },
  {
    flag: "\u{1F1F2}\u{1F1F1}",
    name: f("Mali", "Mali", "مالي"),
    capital: "Bamako",
    cities: ["Bamako", "Sikasso", "Ségou", "Mopti", "Kayes"],
  },
  {
    flag: "\u{1F1F3}\u{1F1EA}",
    name: f("Niger", "Niger", "النيجر"),
    capital: "Niamey",
    cities: ["Niamey", "Zinder", "Maradi", "Agadez", "Tahoua"],
  },
  {
    flag: "\u{1F1F3}\u{1F1EC}",
    name: f("Nigeria", "Nigeria", "نيجيريا"),
    capital: "Abuja",
    cities: ["Lagos", "Abuja", "Kano", "Port Harcourt", "Maiduguri"],
  },
  {
    flag: "\u{1F1F8}\u{1F1F3}",
    name: f("Sénégal", "Senegal", "السنغال"),
    capital: "Dakar",
    cities: ["Dakar", "Saint-Louis", "Thiès", "Touba", "Ziguinchor"],
  },
  {
    flag: "\u{1F1F8}\u{1F1F1}",
    name: f("Sierra Leone", "Sierra Leone", "سيراليون"),
    capital: "Freetown",
    cities: ["Freetown", "Bo", "Kenema", "Makeni", "Koidu"],
  },
  {
    flag: "\u{1F1F9}\u{1F1EC}",
    name: f("Togo", "Togo", "توغو"),
    capital: "Lomé",
    cities: ["Lomé", "Kara", "Sokodé", "Kpalimé", "Atakpamé"],
  },
  {
    flag: "\u{1F1E8}\u{1F1FB}",
    name: f("Cap-Vert", "Cape Verde", "الرأس الأخضر"),
    capital: "Praia",
    cities: ["Praia", "Mindelo", "Santa Maria", "Assomada", "Espargos"],
  },
  {
    flag: "\u{1F1F2}\u{1F1F7}",
    name: f("Mauritanie", "Mauritania", "موريتانيا"),
    capital: "Nouakchott",
    cities: ["Nouakchott", "Nouadhibou", "Kiffa", "Rosso", "Atar"],
  },
];

const northAfrica: Country[] = [
  {
    flag: "\u{1F1E9}\u{1F1FF}",
    name: f("Algérie", "Algeria", "الجزائر"),
    capital: "Alger",
    cities: ["Alger", "Oran", "Constantine", "Annaba", "Blida"],
  },
  {
    flag: "\u{1F1EA}\u{1F1EC}",
    name: f("Égypte", "Egypt", "مصر"),
    capital: "Le Caire",
    cities: ["Le Caire", "Alexandrie", "Gizeh", "Louxor", "Charm el-Cheikh"],
  },
  {
    flag: "\u{1F1F1}\u{1F1FE}",
    name: f("Libye", "Libya", "ليبيا"),
    capital: "Tripoli",
    cities: ["Tripoli", "Benghazi", "Misrata", "Sabha", "Tobrouk"],
  },
  {
    flag: "\u{1F1F2}\u{1F1E6}",
    name: f("Maroc", "Morocco", "المغرب"),
    capital: "Rabat",
    cities: ["Casablanca", "Marrakech", "Rabat", "Fès", "Tanger"],
  },
  {
    flag: "\u{1F1F8}\u{1F1E9}",
    name: f("Soudan", "Sudan", "السودان"),
    capital: "Khartoum",
    cities: ["Khartoum", "Omdourman", "Port-Soudan", "Kassala", "Nyala"],
  },
  {
    flag: "\u{1F1F9}\u{1F1F3}",
    name: f("Tunisie", "Tunisia", "تونس"),
    capital: "Tunis",
    cities: ["Tunis", "Sfax", "Sousse", "Hammamet", "Djerba"],
  },
];

const eastAfrica: Country[] = [
  {
    flag: "\u{1F1E7}\u{1F1EE}",
    name: f("Burundi", "Burundi", "بوروندي"),
    capital: "Gitega",
    cities: ["Bujumbura", "Gitega", "Ngozi", "Muyinga", "Rumonge"],
  },
  {
    flag: "\u{1F1F0}\u{1F1F2}",
    name: f("Comores", "Comoros", "جزر القمر"),
    capital: "Moroni",
    cities: ["Moroni", "Mutsamudu", "Fomboni", "Domoni", "Mitsamiouli"],
  },
  {
    flag: "\u{1F1E9}\u{1F1EF}",
    name: f("Djibouti", "Djibouti", "جيبوتي"),
    capital: "Djibouti",
    cities: ["Djibouti", "Ali Sabieh", "Tadjourah", "Obock", "Dikhil"],
  },
  {
    flag: "\u{1F1EA}\u{1F1F7}",
    name: f("Érythrée", "Eritrea", "إريتريا"),
    capital: "Asmara",
    cities: ["Asmara", "Massaoua", "Keren", "Assab", "Mendefera"],
  },
  {
    flag: "\u{1F1EA}\u{1F1F9}",
    name: f("Éthiopie", "Ethiopia", "إثيوبيا"),
    capital: "Addis-Abeba",
    cities: ["Addis-Abeba", "Dire Dawa", "Bahir Dar", "Hawassa", "Mekele"],
  },
  {
    flag: "\u{1F1F0}\u{1F1EA}",
    name: f("Kenya", "Kenya", "كينيا"),
    capital: "Nairobi",
    cities: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret"],
  },
  {
    flag: "\u{1F1F2}\u{1F1EC}",
    name: f("Madagascar", "Madagascar", "مدغشقر"),
    capital: "Antananarivo",
    cities: ["Antananarivo", "Toamasina", "Antsirabe", "Mahajanga", "Fianarantsoa"],
  },
  {
    flag: "\u{1F1F2}\u{1F1FC}",
    name: f("Malawi", "Malawi", "مالاوي"),
    capital: "Lilongwe",
    cities: ["Lilongwe", "Blantyre", "Mzuzu", "Zomba", "Mangochi"],
  },
  {
    flag: "\u{1F1F2}\u{1F1FA}",
    name: f("Maurice", "Mauritius", "موريشيوس"),
    capital: "Port-Louis",
    cities: ["Port-Louis", "Curepipe", "Quatre Bornes", "Grand Baie", "Flic en Flac"],
  },
  {
    flag: "\u{1F1F2}\u{1F1FF}",
    name: f("Mozambique", "Mozambique", "موزمبيق"),
    capital: "Maputo",
    cities: ["Maputo", "Beira", "Nampula", "Matola", "Pemba"],
  },
  {
    flag: "\u{1F1FA}\u{1F1EC}",
    name: f("Ouganda", "Uganda", "أوغندا"),
    capital: "Kampala",
    cities: ["Kampala", "Entebbe", "Gulu", "Jinja", "Mbarara"],
  },
  {
    flag: "\u{1F1F7}\u{1F1FC}",
    name: f("Rwanda", "Rwanda", "رواندا"),
    capital: "Kigali",
    cities: ["Kigali", "Butare", "Gisenyi", "Ruhengeri", "Cyangugu"],
  },
  {
    flag: "\u{1F1F8}\u{1F1E8}",
    name: f("Seychelles", "Seychelles", "سيشل"),
    capital: "Victoria",
    cities: ["Victoria", "Anse Boileau", "Beau Vallon", "Takamaka", "Baie Sainte-Anne"],
  },
  {
    flag: "\u{1F1F8}\u{1F1F4}",
    name: f("Somalie", "Somalia", "الصومال"),
    capital: "Mogadiscio",
    cities: ["Mogadiscio", "Hargeisa", "Berbera", "Kismayo", "Garoowe"],
  },
  {
    flag: "\u{1F1F8}\u{1F1F8}",
    name: f("Soudan du Sud", "South Sudan", "جنوب السودان"),
    capital: "Djouba",
    cities: ["Djouba", "Malakal", "Wau", "Yei", "Bentiu"],
  },
  {
    flag: "\u{1F1F9}\u{1F1FF}",
    name: f("Tanzanie", "Tanzania", "تنزانيا"),
    capital: "Dodoma",
    cities: ["Dar es Salaam", "Dodoma", "Arusha", "Mwanza", "Zanzibar"],
  },
];

const southernAfrica: Country[] = [
  {
    flag: "\u{1F1FF}\u{1F1E6}",
    name: f("Afrique du Sud", "South Africa", "جنوب أفريقيا"),
    capital: "Pretoria",
    cities: ["Johannesburg", "Le Cap", "Durban", "Pretoria", "Port Elizabeth"],
  },
  {
    flag: "\u{1F1E6}\u{1F1F4}",
    name: f("Angola", "Angola", "أنغولا"),
    capital: "Luanda",
    cities: ["Luanda", "Huambo", "Lobito", "Benguela", "Lubango"],
  },
  {
    flag: "\u{1F1E7}\u{1F1FC}",
    name: f("Botswana", "Botswana", "بوتسوانا"),
    capital: "Gaborone",
    cities: ["Gaborone", "Francistown", "Maun", "Kasane", "Serowe"],
  },
  {
    flag: "\u{1F1F8}\u{1F1FF}",
    name: f("Eswatini", "Eswatini", "إسواتيني"),
    capital: "Mbabane",
    cities: ["Mbabane", "Manzini", "Lobamba", "Siteki", "Piggs Peak"],
  },
  {
    flag: "\u{1F1F1}\u{1F1F8}",
    name: f("Lesotho", "Lesotho", "ليسوتو"),
    capital: "Maseru",
    cities: ["Maseru", "Teyateyaneng", "Mafeteng", "Hlotse", "Mohale's Hoek"],
  },
  {
    flag: "\u{1F1F3}\u{1F1E6}",
    name: f("Namibie", "Namibia", "ناميبيا"),
    capital: "Windhoek",
    cities: ["Windhoek", "Walvis Bay", "Swakopmund", "Oshakati", "Rundu"],
  },
  {
    flag: "\u{1F1FF}\u{1F1F2}",
    name: f("Zambie", "Zambia", "زامبيا"),
    capital: "Lusaka",
    cities: ["Lusaka", "Kitwe", "Ndola", "Livingstone", "Kabwe"],
  },
  {
    flag: "\u{1F1FF}\u{1F1FC}",
    name: f("Zimbabwe", "Zimbabwe", "زيمبابوي"),
    capital: "Harare",
    cities: ["Harare", "Bulawayo", "Mutare", "Gweru", "Victoria Falls"],
  },
];

const europe: Country[] = [
  {
    flag: "\u{1F1EB}\u{1F1F7}",
    name: f("France", "France", "فرنسا"),
    capital: "Paris",
    cities: ["Paris", "Marseille", "Lyon", "Nice", "Toulouse"],
  },
  {
    flag: "\u{1F1EC}\u{1F1E7}",
    name: f("Royaume-Uni", "United Kingdom", "المملكة المتحدة"),
    capital: "Londres",
    cities: ["Londres", "Manchester", "Birmingham", "Édimbourg", "Glasgow"],
  },
  {
    flag: "\u{1F1E9}\u{1F1EA}",
    name: f("Allemagne", "Germany", "ألمانيا"),
    capital: "Berlin",
    cities: ["Berlin", "Munich", "Francfort", "Hambourg", "Cologne"],
  },
  {
    flag: "\u{1F1EA}\u{1F1F8}",
    name: f("Espagne", "Spain", "إسبانيا"),
    capital: "Madrid",
    cities: ["Madrid", "Barcelone", "Valence", "Séville", "Malaga"],
  },
  {
    flag: "\u{1F1EE}\u{1F1F9}",
    name: f("Italie", "Italy", "إيطاليا"),
    capital: "Rome",
    cities: ["Rome", "Milan", "Naples", "Venise", "Florence"],
  },
  {
    flag: "\u{1F1E7}\u{1F1EA}",
    name: f("Belgique", "Belgium", "بلجيكا"),
    capital: "Bruxelles",
    cities: ["Bruxelles", "Anvers", "Gand", "Liège", "Bruges"],
  },
  {
    flag: "\u{1F1F3}\u{1F1F1}",
    name: f("Pays-Bas", "Netherlands", "هولندا"),
    capital: "Amsterdam",
    cities: ["Amsterdam", "Rotterdam", "La Haye", "Utrecht", "Eindhoven"],
  },
  {
    flag: "\u{1F1E8}\u{1F1ED}",
    name: f("Suisse", "Switzerland", "سويسرا"),
    capital: "Berne",
    cities: ["Zurich", "Genève", "Bâle", "Berne", "Lausanne"],
  },
  {
    flag: "\u{1F1F5}\u{1F1F9}",
    name: f("Portugal", "Portugal", "البرتغال"),
    capital: "Lisbonne",
    cities: ["Lisbonne", "Porto", "Faro", "Braga", "Coimbra"],
  },
  {
    flag: "\u{1F1F7}\u{1F1FA}",
    name: f("Russie", "Russia", "روسيا"),
    capital: "Moscou",
    cities: ["Moscou", "Saint-Pétersbourg", "Novossibirsk", "Kazan", "Sotchi"],
  },
];

const middleEast: Country[] = [
  {
    flag: "\u{1F1F9}\u{1F1F7}",
    name: f("Turquie", "Turkey", "تركيا"),
    capital: "Ankara",
    cities: ["Istanbul", "Ankara", "Izmir", "Antalya", "Bursa"],
  },
  {
    flag: "\u{1F1E6}\u{1F1EA}",
    name: f("Émirats arabes unis", "United Arab Emirates", "الإمارات العربية المتحدة"),
    capital: "Abou Dabi",
    cities: ["Dubaï", "Abou Dabi", "Charjah", "Al Aïn", "Ras el-Khaïmah"],
  },
  {
    flag: "\u{1F1F8}\u{1F1E6}",
    name: f("Arabie saoudite", "Saudi Arabia", "السعودية"),
    capital: "Riyad",
    cities: ["Riyad", "Djeddah", "La Mecque", "Médine", "Dammam"],
  },
  {
    flag: "\u{1F1F6}\u{1F1E6}",
    name: f("Qatar", "Qatar", "قطر"),
    capital: "Doha",
    cities: ["Doha", "Al Rayyan", "Al Wakrah", "Al Khor", "Umm Salal"],
  },
  {
    flag: "\u{1F1EE}\u{1F1F1}",
    name: f("Israël", "Israel", "إسرائيل"),
    capital: "Jérusalem",
    cities: ["Jérusalem", "Tel Aviv", "Haïfa", "Eilat", "Beer-Sheva"],
  },
  {
    flag: "\u{1F1EE}\u{1F1F7}",
    name: f("Iran", "Iran", "إيران"),
    capital: "Téhéran",
    cities: ["Téhéran", "Ispahan", "Chiraz", "Mashhad", "Tabriz"],
  },
  {
    flag: "\u{1F1EE}\u{1F1F6}",
    name: f("Irak", "Iraq", "العراق"),
    capital: "Bagdad",
    cities: ["Bagdad", "Bassorah", "Erbil", "Mossoul", "Nadjaf"],
  },
  {
    flag: "\u{1F1F1}\u{1F1E7}",
    name: f("Liban", "Lebanon", "لبنان"),
    capital: "Beyrouth",
    cities: ["Beyrouth", "Tripoli", "Saïda", "Tyr", "Byblos"],
  },
  {
    flag: "\u{1F1F8}\u{1F1FE}",
    name: f("Syrie", "Syria", "سوريا"),
    capital: "Damas",
    cities: ["Damas", "Alep", "Homs", "Lattaquié", "Hama"],
  },
];

const asia: Country[] = [
  {
    flag: "\u{1F1E8}\u{1F1F3}",
    name: f("Chine", "China", "الصين"),
    capital: "Pékin",
    cities: ["Shanghai", "Pékin", "Canton", "Shenzhen", "Chengdu"],
  },
  {
    flag: "\u{1F1EF}\u{1F1F5}",
    name: f("Japon", "Japan", "اليابان"),
    capital: "Tokyo",
    cities: ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya"],
  },
  {
    flag: "\u{1F1EE}\u{1F1F3}",
    name: f("Inde", "India", "الهند"),
    capital: "New Delhi",
    cities: ["Mumbai", "New Delhi", "Bangalore", "Chennai", "Calcutta"],
  },
  {
    flag: "\u{1F1F0}\u{1F1F7}",
    name: f("Corée du Sud", "South Korea", "كوريا الجنوبية"),
    capital: "Séoul",
    cities: ["Séoul", "Busan", "Incheon", "Daegu", "Jeju"],
  },
  {
    flag: "\u{1F1EE}\u{1F1E9}",
    name: f("Indonésie", "Indonesia", "إندونيسيا"),
    capital: "Jakarta",
    cities: ["Jakarta", "Surabaya", "Bandung", "Denpasar", "Yogyakarta"],
  },
  {
    flag: "\u{1F1F2}\u{1F1FE}",
    name: f("Malaisie", "Malaysia", "ماليزيا"),
    capital: "Kuala Lumpur",
    cities: ["Kuala Lumpur", "George Town", "Johor Bahru", "Kota Kinabalu", "Malacca"],
  },
  {
    flag: "\u{1F1F9}\u{1F1ED}",
    name: f("Thaïlande", "Thailand", "تايلاند"),
    capital: "Bangkok",
    cities: ["Bangkok", "Chiang Mai", "Phuket", "Pattaya", "Krabi"],
  },
  {
    flag: "\u{1F1F8}\u{1F1EC}",
    name: f("Singapour", "Singapore", "سنغافورة"),
    capital: "Singapour",
    cities: ["Marina Bay", "Orchard", "Sentosa", "Chinatown", "Jurong"],
  },
  {
    flag: "\u{1F1F5}\u{1F1F0}",
    name: f("Pakistan", "Pakistan", "باكستان"),
    capital: "Islamabad",
    cities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Peshawar"],
  },
];

const americas: Country[] = [
  {
    flag: "\u{1F1FA}\u{1F1F8}",
    name: f("États-Unis", "United States", "الولايات المتحدة"),
    capital: "Washington",
    cities: ["New York", "Los Angeles", "Miami", "Chicago", "Washington"],
  },
  {
    flag: "\u{1F1E8}\u{1F1E6}",
    name: f("Canada", "Canada", "كندا"),
    capital: "Ottawa",
    cities: ["Toronto", "Montréal", "Vancouver", "Ottawa", "Québec"],
  },
  {
    flag: "\u{1F1F2}\u{1F1FD}",
    name: f("Mexique", "Mexico", "المكسيك"),
    capital: "Mexico",
    cities: ["Mexico", "Cancún", "Guadalajara", "Monterrey", "Tijuana"],
  },
  {
    flag: "\u{1F1E7}\u{1F1F7}",
    name: f("Brésil", "Brazil", "البرازيل"),
    capital: "Brasilia",
    cities: ["São Paulo", "Rio de Janeiro", "Brasilia", "Salvador", "Fortaleza"],
  },
  {
    flag: "\u{1F1E6}\u{1F1F7}",
    name: f("Argentine", "Argentina", "الأرجنتين"),
    capital: "Buenos Aires",
    cities: ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Bariloche"],
  },
  {
    flag: "\u{1F1E8}\u{1F1F4}",
    name: f("Colombie", "Colombia", "كولومبيا"),
    capital: "Bogota",
    cities: ["Bogota", "Medellín", "Cali", "Carthagène", "Barranquilla"],
  },
  {
    flag: "\u{1F1E8}\u{1F1F1}",
    name: f("Chili", "Chile", "تشيلي"),
    capital: "Santiago",
    cities: ["Santiago", "Valparaíso", "Concepción", "La Serena", "Punta Arenas"],
  },
  {
    flag: "\u{1F1F5}\u{1F1EA}",
    name: f("Pérou", "Peru", "بيرو"),
    capital: "Lima",
    cities: ["Lima", "Cusco", "Arequipa", "Trujillo", "Iquitos"],
  },
];

const oceania: Country[] = [
  {
    flag: "\u{1F1E6}\u{1F1FA}",
    name: f("Australie", "Australia", "أستراليا"),
    capital: "Canberra",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Canberra"],
  },
  {
    flag: "\u{1F1F3}\u{1F1FF}",
    name: f("Nouvelle-Zélande", "New Zealand", "نيوزيلندا"),
    capital: "Wellington",
    cities: ["Auckland", "Wellington", "Christchurch", "Queenstown", "Hamilton"],
  },
];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .trim();
}

const labels = {
  fr: {
    title: "Hôtels",
    back: "Retour",
    central: "Afrique Centrale",
    west: "Afrique de l'Ouest",
    north: "Afrique du Nord",
    east: "Afrique de l'Est",
    southern: "Afrique Australe",
    europe: "Europe",
    middleEast: "Moyen-Orient",
    asia: "Asie",
    americas: "Amériques",
    oceania: "Océanie",
    search: "Rechercher un pays...",
    noResult: "Aucun pays trouvé",
    clear: "Effacer la recherche",
    cities: "Villes",
    soon: (city: string) => `Hôtels à ${city} : bientôt disponibles`,
  },
  en: {
    title: "Hotels",
    back: "Back",
    central: "Central Africa",
    west: "West Africa",
    north: "North Africa",
    east: "East Africa",
    southern: "Southern Africa",
    europe: "Europe",
    middleEast: "Middle East",
    asia: "Asia",
    americas: "Americas",
    oceania: "Oceania",
    search: "Search for a country...",
    noResult: "No country found",
    clear: "Clear search",
    cities: "Cities",
    soon: (city: string) => `Hotels in ${city}: coming soon`,
  },
  ar: {
    title: "الفنادق",
    back: "رجوع",
    central: "أفريقيا الوسطى",
    west: "غرب أفريقيا",
    north: "شمال أفريقيا",
    east: "شرق أفريقيا",
    southern: "جنوب أفريقيا",
    europe: "أوروبا",
    middleEast: "الشرق الأوسط",
    asia: "آسيا",
    americas: "الأمريكتان",
    oceania: "أوقيانوسيا",
    search: "ابحث عن بلد...",
    noResult: "لم يتم العثور على بلد",
    clear: "مسح البحث",
    cities: "المدن",
    soon: (city: string) => `الفنادق في ${city}: قريبًا`,
  },
} as const;

export function HotelsSection({ lang, onExit }: { lang: Lang; onExit: () => void }) {
  const t = labels[lang];
  const [country, setCountry] = useState<Country | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  function goBack() {
    if (city) setCity(null);
    else if (country) setCountry(null);
    else onExit();
  }

  const groups: { title: string; countries: Country[] }[] = [
    { title: t.central, countries: centralAfrica },
    { title: t.west, countries: westAfrica },
    { title: t.north, countries: northAfrica },
    { title: t.east, countries: eastAfrica },
    { title: t.southern, countries: southernAfrica },
    { title: t.europe, countries: europe },
    { title: t.middleEast, countries: middleEast },
    { title: t.asia, countries: asia },
    { title: t.americas, countries: americas },
    { title: t.oceania, countries: oceania },
  ];

  const normalizedQuery = normalize(query);
  const searching = normalizedQuery.length > 0;
  const results = searching
    ? groups.flatMap((group) =>
        group.countries
          .filter((c) =>
            [c.name.fr, c.name.en, c.name.ar, c.capital].some((value) =>
              normalize(value).includes(normalizedQuery),
            ),
          )
          .map((c) => ({ country: c, group: group.title })),
      )
    : [];

  return (
    <div className="flex flex-col gap-4" dir={lang === "ar" ? "rtl" : "ltr"}>
      <button type="button" onClick={goBack} className="self-start text-sm font-semibold text-navy">
        {t.back}
      </button>
      <h1 className="text-2xl font-bold text-navy">{t.title}</h1>

      {!country && (
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            aria-label={t.search}
            autoComplete="off"
            className="w-full rounded-2xl border border-line bg-surface px-4 py-3 pe-12 text-base text-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t.clear}
              className="absolute inset-y-0 end-0 flex w-12 items-center justify-center text-lg font-bold text-muted"
            >
              {"\u00D7"}
            </button>
          )}
        </div>
      )}

      {!country && searching && (
        <ul className="flex flex-col gap-2">
          {results.length === 0 && (
            <li role="status" className="rounded-2xl border border-line bg-surface p-4 text-base font-semibold text-navy">
              {t.noResult}
            </li>
          )}
          {results.map(({ country: c, group }) => (
            <li key={c.name.fr}>
              <button
                type="button"
                onClick={() => setCountry(c)}
                className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-start text-base font-semibold text-foreground"
              >
                <span aria-hidden="true" className="text-2xl">
                  {c.flag}
                </span>
                <span>
                  {c.name[lang]} ({c.capital}) - {group}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!country &&
        !searching &&
        groups.map((group) => (
          <section key={group.title} className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-hotel">{group.title}</h2>
            <ul className="flex flex-col gap-2">
              {group.countries.map((c) => (
                <li key={c.name.fr}>
                  <button
                    type="button"
                    onClick={() => setCountry(c)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-start text-base font-semibold text-foreground"
                  >
                    <span aria-hidden="true" className="text-2xl">
                      {c.flag}
                    </span>
                    <span>
                      {c.name[lang]} ({c.capital})
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}

      {country && (
        <section className="flex flex-col gap-3">
          <h2 className="flex items-center gap-3 text-lg font-bold text-hotel">
            <span aria-hidden="true" className="text-2xl">
              {country.flag}
            </span>
            <span>
              {country.name[lang]} ({country.capital})
            </span>
          </h2>
          <p className="text-sm font-semibold text-muted">{t.cities}</p>
          <ul className="flex flex-col gap-2">
            {country.cities.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => setCity(name)}
                  aria-pressed={city === name}
                  className={
                    city === name
                      ? "w-full rounded-2xl bg-hotel px-4 py-3 text-start text-base font-semibold text-on-dark"
                      : "w-full rounded-2xl border border-line bg-surface px-4 py-3 text-start text-base font-semibold text-foreground"
                  }
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
          {city && (
            <p role="status" className="rounded-2xl border border-line bg-surface p-4 text-base font-semibold text-navy">
              {t.soon(city)}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
