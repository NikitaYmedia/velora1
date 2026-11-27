export type Category = "Clothing" | "Bag" | "Shoes" | "Accessories" | "Popular";

export interface Product {
    id: string;
    name: string;
    price: number;
    categories: Category[];
}

export const filter: Array<"All" | Category> = [
    "All",
    "Clothing",
    "Bag",
    "Accessories",
    "Popular",
];

export const products: Product[] = [
    { id: "frost-suit", name: "Frost Suit", price: 1390, categories: ["Clothing", "Popular"] },
    { id: "shadow-wrap", name: "Shadow Wrap", price: 1480, categories: ["Clothing"] },
    { id: "stone-hoodie", name: "Stone Hoodie Set", price: 1658, categories: ["Clothing", "Popular"] },
    { id: "charcoal-puffer", name: "Charcoal Puffer", price: 1320, categories: ["Clothing", "Accessories"] },
];

export const services: string[] = [
    "Personal Styling",
    "Trend Curation",
    "Custom Tailoring",
    "Exclusive Collections",
]