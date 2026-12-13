// Mock veri: API hazır olana kadar ekranı besleyen örnek kayıtlar.
// Bütün isimler örnektir, gerçek kişi bilgisi değildir.

export const studio = {
  name: "Nabız Dans Akademi",
  contact: "Alsancak, İzmir · iletisim@nabizdans.example",
};

// Fiziksel salonlar (mekân). Ders türü değildir.
export const rooms = ["Ayna Salonu", "Ahşap Salon", "Teras Salonu"];

export const members = [
  "Ada", "Can", "Ela", "Mina",
  "Ali", "Ege", "Su", "Arda",
  "Nil", "Lara", "Kerem", "Ekin",
  "Selin"
];

export const trainers = ["Defne", "Burak", "Zeynep", "Onur"];

// Örnek bir günün oturumları: saat + ders türü + salon + eğitmen.
export const sessions = [
  { id: 1, time: "10.00", lesson: "Bale (Başlangıç)", room: "Ahşap Salon", trainer: "Zeynep" },
  { id: 2, time: "12.30", lesson: "Zumba", room: "Teras Salonu", trainer: "Onur" },
  { id: 3, time: "17.00", lesson: "Hip Hop", room: "Ayna Salonu", trainer: "Burak" },
  { id: 4, time: "18.30", lesson: "Salsa", room: "Ayna Salonu", trainer: "Defne" },
  { id: 5, time: "19.00", lesson: "Çağdaş Dans", room: "Ahşap Salon", trainer: "Zeynep" },
  { id: 6, time: "20.30", lesson: "Tango", room: "Teras Salonu", trainer: "Defne" }
];
