export const items = [
  {
    id: 1,
    title: "Dasar HTML & CSS",
    level: "Pemula",
    duration: "4 jam",
    description: "Membangun halaman web pertama dengan struktur HTML semantik dan styling CSS.",
  },
  {
    id: 2,
    title: "JavaScript Modern",
    level: "Pemula",
    duration: "6 jam",
    description: "Variabel, fungsi, array, object, dan async/await untuk pemula.",
  },
  {
    id: 3,
    title: "React Fundamental",
    level: "Menengah",
    duration: "8 jam",
    description: "Komponen, props, state, dan event handling di React.",
  },
  {
    id: 4,
    title: "Routing dengan React Router",
    level: "Menengah",
    duration: "5 jam",
    description: "Navigasi antarhalaman, parameter URL, dan nested route.",
  },
  {
    id: 5,
    title: "State Global dengan Context",
    level: "Lanjut",
    duration: "5 jam",
    description: "Berbagi state antar komponen tanpa prop drilling memakai Context API.",
  },
  {
    id: 6,
    title: "Testing Komponen React",
    level: "Lanjut",
    duration: "6 jam",
    description: "Menulis test komponen dengan Vitest dan Testing Library.",
  },
];

// id dari useParams selalu string, jadi diubah ke number dulu
export function getItemById(id) {
  return items.find((item) => item.id === Number(id));
}
