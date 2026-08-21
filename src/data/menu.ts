export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  allergens: string[]
}

export interface MenuCategory {
  id: string
  name: string
  items: MenuItem[]
}

export const IMPORTED_MENU: MenuCategory[] = [
  {
    id: 'cat_entrees',
    name: 'Entrées',
    items: [
      { id: 'e1', name: 'Velouté de saison', description: 'Légumes du marché, crème fraîche', price: 8.5, allergens: ['lait'] },
      { id: 'e2', name: 'Burrata', description: 'Tomates anciennes, basilic', price: 12, allergens: ['lait'] },
      { id: 'e3', name: "Tartare de saumon", description: 'Avocat, citron vert', price: 13.5, allergens: ['poisson'] },
    ],
  },
  {
    id: 'cat_plats',
    name: 'Plats',
    items: [
      { id: 'p1', name: 'Entrecôte grillée', description: 'Frites maison, sauce au poivre', price: 24, allergens: [] },
      { id: 'p2', name: 'Risotto aux champignons', description: 'Parmesan, huile de truffe', price: 19, allergens: ['lait'] },
      { id: 'p3', name: 'Dos de cabillaud', description: 'Légumes de saison, beurre blanc', price: 22, allergens: ['poisson', 'lait'] },
      { id: 'p4', name: 'Burger La Table', description: 'Bœuf, cheddar, oignons confits', price: 18, allergens: ['gluten', 'lait'] },
    ],
  },
  {
    id: 'cat_desserts',
    name: 'Desserts',
    items: [
      { id: 'd1', name: 'Tarte au citron', description: 'Meringue légère', price: 8, allergens: ['gluten', 'œuf'] },
      { id: 'd2', name: 'Moelleux au chocolat', description: 'Glace vanille', price: 9, allergens: ['gluten', 'lait', 'œuf'] },
    ],
  },
  {
    id: 'cat_boissons',
    name: 'Boissons',
    items: [
      { id: 'b1', name: 'Verre de vin rouge', description: 'Sélection du sommelier', price: 6.5, allergens: ['sulfites'] },
      { id: 'b2', name: 'Limonade artisanale', description: 'Faite maison', price: 5, allergens: [] },
    ],
  },
]
