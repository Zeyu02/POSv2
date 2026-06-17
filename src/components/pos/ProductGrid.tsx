import ProductCard from './ProductCard'

export type Product = {
  id: string
  name: string
  category: string
  price: string
  image: string
}

const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Espresso',
    category: 'Bar',
    price: '$3.50',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p2',
    name: 'Cheeseburger',
    category: 'Food',
    price: '$12.99',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p3',
    name: 'Red Wine',
    category: 'Wine',
    price: '$9.00',
    image:
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p4',
    name: 'Tomato Soup',
    category: 'Soup',
    price: '$6.25',
    image:
      'https://images.unsplash.com/photo-1540614124653-1f3a8b0e0f5a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p5',
    name: 'Margherita Pizza',
    category: 'Pizzas',
    price: '$15.50',
    image:
      'https://images.unsplash.com/photo-1601924638867-3ec6f8b9c5a1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p6',
    name: 'Grilled Fish',
    category: 'Fish',
    price: '$18.75',
    image:
      'https://images.unsplash.com/photo-1526318472351-c75fcf070305?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p7',
    name: 'Latte',
    category: 'Bar',
    price: '$4.50',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p8',
    name: 'Caesar Salad',
    category: 'Food',
    price: '$11.00',
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p9',
    name: 'Pinot Noir',
    category: 'Wine',
    price: '$10.75',
    image:
      'https://images.unsplash.com/photo-1547595628-c61a2b0b4e8b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p10',
    name: 'Miso Soup',
    category: 'Soup',
    price: '$5.75',
    image:
      'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p11',
    name: 'Pepperoni Pizza',
    category: 'Pizzas',
    price: '$16.25',
    image:
      'https://images.unsplash.com/photo-1604697961001-0f4a3b5f2e8d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p12',
    name: 'Salmon Plate',
    category: 'Fish',
    price: '$19.50',
    image:
      'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80',
  },
]

export default function ProductGrid({
  onAddToCart,
  activeCategory = 'all',
  search = '',
}: {
  onAddToCart: (productId: string) => void
  activeCategory?: string
  search?: string
}) {
  const normalizedSearch = search.trim().toLowerCase()



  const normalizeCategory = (category: string) => {
    const c = category.trim().toLowerCase()
    const map: Record<string, string> = {
      bar: 'bar',
      food: 'food',
      wine: 'wine',
      soup: 'soup',
      pizzas: 'pizzas',
      pizza: 'pizzas',
      fish: 'fish',
      seafood: 'fish',
      drinks: 'bar',
      popular: 'popular',
    }
    return map[c] ?? c
  }

  const filtered = mockProducts.filter((p) => {
    const productCategory = normalizeCategory(p.category)
    const normalizedActive = normalizeCategory(activeCategory)

    const matchesCategory =
      normalizedActive === 'all' ||
      (normalizedActive === 'popular'
        ? ['bar', 'food'].includes(productCategory)
        : productCategory === normalizedActive)

    const matchesSearch =
      !normalizedSearch || p.name.toLowerCase().includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })


  return (
    <div className="space-y-3">
      {filtered.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              imageSrc={p.image}
              onAdd={() => onAddToCart(p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-slate-200/70 bg-white/50 p-3 text-sm text-slate-500">
          No products found.
        </div>
      )}
    </div>
  )
}


