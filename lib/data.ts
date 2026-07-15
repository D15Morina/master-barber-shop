export type Service = {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
  icon: string;
};

export type Barber = {
  id: string;
  name: string;
  role: string;
  experience: string;
  rating: number;
  image: string;
  specialties: string[];
};

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  badge?: string;
};

export const services: Service[] = [
  { id: "haircut", name: "Prerje flokësh", price: 4, duration: 30, description: "Prerje moderne ose klasike, e përshtatur me formën e fytyrës dhe stilin tënd.", icon: "Scissors" },
  { id: "beard", name: "Rregullim mjekre", price: 1, duration: 15, description: "Konturim i pastër, shkurtim preciz dhe përfundim profesional.", icon: "Sparkles" },
  { id: "combo", name: "Prerje + mjekër", price: 5, duration: 45, description: "Paketa e plotë për një pamje të freskët dhe të rregulluar.", icon: "Crown" },
  { id: "dye", name: "Ngjyrosje flokësh", price: 8, duration: 60, description: "Ngjyrë e njëtrajtshme me produkte profesionale dhe kujdes të plotë.", icon: "Droplets" },
  { id: "kids", name: "Prerje për fëmijë", price: 3, duration: 25, description: "Shërbim i qetë, i shpejtë dhe miqësor për klientët tanë më të vegjël.", icon: "Smile" },
  { id: "premium", name: "Stilim premium", price: 6, duration: 40, description: "Këshillim stili, larje, tharje dhe formësim me produkte premium.", icon: "Star" }
];

export const barbers: Barber[] = [
  { id: "ardit", name: "Ardit K.", role: "Master Barber", experience: "8 vite eksperiencë", rating: 4.9, image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85", specialties: ["Fade", "Prerje klasike", "Mjekër"] },
  { id: "leon", name: "Leon M.", role: "Senior Barber", experience: "6 vite eksperiencë", rating: 4.8, image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85", specialties: ["Skin fade", "Stilim", "Fëmijë"] },
  { id: "dren", name: "Dren H.", role: "Style Specialist", experience: "5 vite eksperiencë", rating: 4.9, image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85", specialties: ["Ngjyrosje", "Textured crop", "Këshillim"] }
];

export const products: Product[] = [
  { id: "wax", name: "Matte Styling Wax", category: "Stilim", price: 7.5, stock: 14, badge: "Më i shituri", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=900&q=85" },
  { id: "beard-oil", name: "Premium Beard Oil", category: "Mjekër", price: 9, stock: 8, badge: "Premium", image: "https://images.unsplash.com/photo-1627875777083-17e76e4db4a7?auto=format&fit=crop&w=900&q=85" },
  { id: "shampoo", name: "Daily Fresh Shampoo", category: "Kujdes", price: 6, stock: 18, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85" },
  { id: "trimmer", name: "Precision Trimmer X1", category: "Pajisje", price: 29, stock: 4, badge: "Stok i kufizuar", image: "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=900&q=85" },
  { id: "aftershave", name: "Classic Aftershave", category: "Kujdes", price: 8, stock: 11, image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85" },
  { id: "disinfectant", name: "Professional Disinfectant", category: "Higjienë", price: 4.5, stock: 22, image: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&w=900&q=85" }
];

export const bookedSlots: Record<string, string[]> = {
  ardit: ["10:00", "11:30", "14:00"],
  leon: ["09:30", "12:00", "15:30"],
  dren: ["10:30", "13:00", "16:00"]
};
