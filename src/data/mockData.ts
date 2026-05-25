export const stats = [
  { label: "Reservations", value: "1 247", change: "+12.5%", up: true, icon: "booking" },
  { label: "Commissions", value: "34 890 \u20ac", change: "+8.3%", up: true, icon: "commission" },
  { label: "Clients actifs", value: "856", change: "+5.2%", up: true, icon: "clients" },
  { label: "Taux de conversion", value: "68%", change: "-2.1%", up: false, icon: "conversion" },
];

export const revenueData = [
  { mois: "Jan", commissions: 4200, reservations: 82 },
  { mois: "Fev", commissions: 5100, reservations: 95 },
  { mois: "Mar", commissions: 4800, reservations: 88 },
  { mois: "Avr", commissions: 6200, reservations: 112 },
  { mois: "Mai", commissions: 7100, reservations: 128 },
  { mois: "Jun", commissions: 8500, reservations: 156 },
  { mois: "Jul", commissions: 9200, reservations: 178 },
  { mois: "Aou", commissions: 8800, reservations: 165 },
  { mois: "Sep", commissions: 7400, reservations: 142 },
  { mois: "Oct", commissions: 6900, reservations: 130 },
  { mois: "Nov", commissions: 5800, reservations: 108 },
  { mois: "Dec", commissions: 7600, reservations: 145 },
];

export const topDestinations = [
  { nom: "Marrakech", pays: "Maroc", reservations: 234, image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=400&h=300&fit=crop" },
  { nom: "Santorin", pays: "Grece", reservations: 198, image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&h=300&fit=crop" },
  { nom: "Bali", pays: "Indonesie", reservations: 176, image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop" },
  { nom: "Maldives", pays: "Maldives", reservations: 152, image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&h=300&fit=crop" },
  { nom: "Dubal", pays: "Emirats Arabes Unis", reservations: 143, image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop" },
];

export const recentBookings = [
  { id: "RES-2847", client: "Marie Dupont", hotel: "Riad Yasmine", destination: "Marrakech", dates: "12-18 Jun 2026", prix: "1 450 \u20ac", commission: "217 \u20ac", statut: "confirmee" },
  { id: "RES-2846", client: "Pierre Martin", hotel: "Sunset Villas", destination: "Santorin", dates: "20-27 Jul 2026", prix: "2 890 \u20ac", commission: "433 \u20ac", statut: "confirmee" },
  { id: "RES-2845", client: "Sophie Laurent", hotel: "Ubud Resort", destination: "Bali", dates: "5-15 Aou 2026", prix: "3 200 \u20ac", commission: "480 \u20ac", statut: "en_attente" },
  { id: "RES-2844", client: "Jean Moreau", hotel: "Marina Bay Hotel", destination: "Dubai", dates: "1-7 Sep 2026", prix: "4 100 \u20ac", commission: "615 \u20ac", statut: "confirmee" },
  { id: "RES-2843", client: "Claire Bernard", hotel: "Paradise Island", destination: "Maldives", dates: "10-17 Oct 2026", prix: "5 600 \u20ac", commission: "840 \u20ac", statut: "en_attente" },
];

export const marginData = [
  { categorie: "Hotels 3*", marge: 12 },
  { categorie: "Hotels 4*", marge: 15 },
  { categorie: "Hotels 5*", marge: 18 },
  { categorie: "Villas", marge: 20 },
  { categorie: "Resorts", marge: 22 },
];

export const notifications = [
  { id: 1, message: "Nouvelle reservation confirmee - RES-2847", temps: "Il y a 5 min", type: "success" },
  { id: 2, message: "Paiement recu de Pierre Martin - 2 890 \u20ac", temps: "Il y a 20 min", type: "info" },
  { id: 3, message: "Demande de devis en attente - Claire Bernard", temps: "Il y a 1h", type: "warning" },
  { id: 4, message: "Commission versee sur votre compte - 1 250 \u20ac", temps: "Il y a 2h", type: "success" },
];

export const hotelSearchResults = [
  { nom: "Riad Yasmine", ville: "Marrakech", etoiles: 4, prixBase: 120, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop", note: 4.7 },
  { nom: "Sunset Luxury Villas", ville: "Santorin", etoiles: 5, prixBase: 280, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop", note: 4.9 },
  { nom: "Ubud Tropical Resort", ville: "Bali", etoiles: 4, prixBase: 95, image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop", note: 4.6 },
  { nom: "Marina Bay Hotel", ville: "Dubai", etoiles: 5, prixBase: 350, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop", note: 4.8 },
];
