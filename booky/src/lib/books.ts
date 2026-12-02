export type Category = "Roman" | "Policier" | "Science-fiction" | "Fantasy";

export type Book = {
  id: string;
  title: string;
  author: string;
  price: number; // en euros — 0 signifie "à donner"
  condition: string;
  category: Category;
  description: string;
  seller: { name: string; memberSince: string; location: string };
};

export const CATEGORIES: { key: Category; label: string; emoji: string }[] = [
  { key: "Roman", label: "Roman", emoji: "📖" },
  { key: "Policier", label: "Policier", emoji: "🕵️" },
  { key: "Science-fiction", label: "Sci-Fi", emoji: "🚀" },
  { key: "Fantasy", label: "Fantasy", emoji: "🐉" },
];

export const BOOKS: Book[] = [
  {
    id: "hp1",
    title: "Harry Potter à l'école des sorciers",
    author: "J.K. Rowling",
    price: 10,
    condition: "Bon état",
    category: "Fantasy",
    description:
      "Premier tome de la célèbre saga Harry Potter. Livre en très bon état, sans annotation. Idéal pour (re)découvrir Poudlard.",
    seller: { name: "Léa M.", memberSince: "mars 2026", location: "Lyon" },
  },
  {
    id: "hp2",
    title: "Harry Potter et la Chambre des secrets",
    author: "J.K. Rowling",
    price: 9,
    condition: "Bon état",
    category: "Fantasy",
    description: "Deuxième tome de la saga. Couverture légèrement marquée, pages impeccables.",
    seller: { name: "Léa M.", memberSince: "mars 2026", location: "Lyon" },
  },
  {
    id: "hp3",
    title: "Harry Potter et le prisonnier d'Azkaban",
    author: "J.K. Rowling",
    price: 11,
    condition: "Comme neuf",
    category: "Fantasy",
    description: "Troisième tome, lu une seule fois. Aucune trace d'usure.",
    seller: { name: "Thomas R.", memberSince: "janvier 2026", location: "Paris" },
  },
  {
    id: "le-petit-prince",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    price: 8,
    condition: "Bon état",
    category: "Roman",
    description: "Édition classique illustrée. Un indispensable, en bon état général.",
    seller: { name: "Hûriye E.", memberSince: "octobre 2025", location: "Strasbourg" },
  },
  {
    id: "1984",
    title: "1984",
    author: "George Orwell",
    price: 6,
    condition: "Correct",
    category: "Science-fiction",
    description: "Le classique dystopique d'Orwell. Quelques passages soulignés au crayon.",
    seller: { name: "Thomas R.", memberSince: "janvier 2026", location: "Paris" },
  },
  {
    id: "l-etranger",
    title: "L'Étranger",
    author: "Albert Camus",
    price: 5,
    condition: "Bon état",
    category: "Roman",
    description: "Roman incontournable de Camus. Format poche, en bon état.",
    seller: { name: "Hûriye E.", memberSince: "octobre 2025", location: "Strasbourg" },
  },
  {
    id: "da-vinci-code",
    title: "Da Vinci Code",
    author: "Dan Brown",
    price: 4,
    condition: "Correct",
    category: "Policier",
    description: "Thriller à succès. Reliure un peu assouplie par la lecture.",
    seller: { name: "Karim B.", memberSince: "juin 2026", location: "Marseille" },
  },
  {
    id: "ils-etaient-dix",
    title: "Ils étaient dix",
    author: "Agatha Christie",
    price: 6,
    condition: "Bon état",
    category: "Policier",
    description: "Le chef-d'œuvre d'Agatha Christie. Édition récente, très bon état.",
    seller: { name: "Karim B.", memberSince: "juin 2026", location: "Marseille" },
  },
  {
    id: "dune",
    title: "Dune",
    author: "Frank Herbert",
    price: 12,
    condition: "Bon état",
    category: "Science-fiction",
    description: "Premier tome du cycle de Dune. Épais mais en très bon état.",
    seller: { name: "Thomas R.", memberSince: "janvier 2026", location: "Paris" },
  },
  {
    id: "le-seigneur-des-anneaux",
    title: "Le Seigneur des Anneaux",
    author: "J.R.R. Tolkien",
    price: 15,
    condition: "Occasion",
    category: "Fantasy",
    description: "Intégrale en un volume. Tranche un peu usée, intérieur propre.",
    seller: { name: "Léa M.", memberSince: "mars 2026", location: "Lyon" },
  },
  {
    id: "fahrenheit-451",
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    price: 0,
    condition: "Correct",
    category: "Science-fiction",
    description: "À donner ! Petit classique de science-fiction, légèrement jauni.",
    seller: { name: "Karim B.", memberSince: "juin 2026", location: "Marseille" },
  },
  {
    id: "germinal",
    title: "Germinal",
    author: "Émile Zola",
    price: 7,
    condition: "Bon état",
    category: "Roman",
    description: "Roman naturaliste de Zola. Édition scolaire annotée en fin d'ouvrage.",
    seller: { name: "Hûriye E.", memberSince: "octobre 2025", location: "Strasbourg" },
  },
];

export function getBook(id: string): Book | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function formatPrice(price: number): string {
  return price === 0 ? "Gratuit" : `${price} €`;
}
