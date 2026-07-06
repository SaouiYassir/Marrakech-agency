const agency = {
  name: "Marrakech Location",
  tagline: "Louez votre voiture en toute simplicité",

  phone: "+212 XXX XXX XXX",
  whatsapp: "212XXXXXXXXX", // no + or spaces, used in wa.me links
  email: "contact@casablancalocation.ma",

  address: {
    street: "Adresse de l'agence",
    city: "Casablanca",
    country: "Maroc",
    mapEmbedUrl: "https://www.google.com/maps/embed?...", // your corrected Casablanca embed
  },

  hours: "Lun - Sam : 8h - 20h",

  socials: {
    instagram: "https://instagram.com/...",
    facebook: "https://facebook.com/...",
    tiktok: "https://tiktok.com/@...",
  },

  legal: {
    licenseNumber: "N° XXXXX",
    minAge: 21,
    minLicenseYears: 1,
    cancellationPolicy: "Annulation gratuite jusqu'à 48h avant la prise en charge.",
    paymentNote: "Aucun prépaiement — paiement à la prise en charge (espèces ou carte).",
  },

  whatsappMessageTemplate: ({ car, pickupDate, pickupLocation, returnDate, name, phone, notes }: {
    car: string;
    pickupDate: string;
    pickupLocation: string;
    returnDate: string;
    name: string;
    phone: string;
    notes?: string; // Optional if notes can be undefined or empty
  }) => 
`Bonjour ${agency.name}, je souhaite réserver :
- Voiture : ${car}
- Prise en charge : ${pickupDate} à ${pickupLocation}
- Retour : ${returnDate}
- Nom : ${name}
- Téléphone : ${phone}
Notes : ${notes || "-"}`,
};

export default agency;