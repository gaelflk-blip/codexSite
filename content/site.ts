export const siteConfig = {
  name: "Acatacos",
  description: "Street food mexicaine premium à Bruxelles.",
  phone: "0487385577",
  email: "gaelflk@gmail.com",
  instagram: "https://www.instagram.com/acatacos",
  baseline: "Street food mexicaine · Bruxelles",
};

export const marketSchedule = [
  {
    day: "Lundi",
    place: "Saint-Gilles, Place Maurice Van Meenen",
    time: "12:00–21:00",
  },
  {
    day: "Mercredi",
    place: "Ixelles, Place du Châtelain",
    time: "12:00–19:40",
  },
  {
    day: "Vendredi",
    place: "Schaerbeek, Place du Châtelain",
    time: "16:00–20:30",
  },
] as const;

export const menuSections = [
  {
    title: "Tacos",
    items: ["Pollo adobado", "Bœuf mijoté chipotle", "Carnitas confites", "Option veggie grillée"],
  },
  {
    title: "Quesadillas",
    items: ["Fromage fondant & pico de gallo", "Poulet mariné & cheddar", "Veggie poivrons rôtis"],
  },
  {
    title: "Boissons",
    items: ["Agua fresca maison", "Horchata", "Sodas artisanaux", "Café mexicain"],
  },
] as const;
