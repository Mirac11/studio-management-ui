// Mock veri: API hazır olana kadar ekranı besleyen örnek kayıtlar.
// Bütün isimler örnektir, gerçek kişi bilgisi değildir.

export const studio = {
  name: "Tını Müzik Stüdyosu",
  contact: "Kadıköy, İstanbul · iletisim@tinimuzik.example",
};

// Fiziksel odalar (mekân). Ders türü değildir.
export const rooms = ["Piyano Odası", "Davul Odası", "Prova Salonu"];

export const members = [
  "Ada", "Can", "Ela", "Mina",
  "Ali", "Ege", "Su", "Arda",
  "Nil", "Kerem", "Selin"
];

export const trainers = ["Aslı", "Mert", "Kaan", "İrem", "Deniz"];

// Örnek bir günün dersleri: saat + ders türü + oda + eğitmen.
export const sessions = [
  { id: 1, time: "10.00", lesson: "Piyano (Başlangıç)", room: "Piyano Odası", trainer: "Aslı" },
  { id: 2, time: "11.30", lesson: "Klasik Gitar", room: "Prova Salonu", trainer: "Mert" },
  { id: 3, time: "14.00", lesson: "Davul", room: "Davul Odası", trainer: "Kaan" },
  { id: 4, time: "15.30", lesson: "Şan", room: "Piyano Odası", trainer: "İrem" },
  { id: 5, time: "17.00", lesson: "Bağlama", room: "Prova Salonu", trainer: "Deniz" },
  { id: 6, time: "18.30", lesson: "Elektro Gitar", room: "Davul Odası", trainer: "Mert" },
  { id: 7, time: "20.00", lesson: "Grup Provası", room: "Prova Salonu", trainer: "Kaan" }
];
