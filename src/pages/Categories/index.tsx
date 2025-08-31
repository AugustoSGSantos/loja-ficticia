import ProductsList from '../../components/ProductsList'

import { useGetProductsQuery } from '../../services/api'

const Categories = () => {
  const { data: products, isLoading } = useGetProductsQuery()
  // Categorias da Fake Store API
  const categories = [
    { key: 'electronics', title: 'Eletrônicos', background: 'black' },
    { key: 'jewelery', title: 'Jóias', background: 'gray' },
    { key: "men's clothing", title: 'Roupas Masculinas', background: 'black' },
    { key: "women's clothing", title: 'Roupas Femininas', background: 'gray' }
  ]
  // Função para adaptar produto para Game
  const adaptProduct = (product: any) => ({
    id: product.id,
    name: product.title,
    description: product.description,
    details: {
      category: product.category,
      system: 'N/A',
      developer: 'FakeStore',
      publisher: 'FakeStore',
      languages: ['en']
    },
    media: {
      thumbnail: product.image,
      cover: product.image,
      gallery: [{ type: 'image' as const, url: product.image }]
    },
    prices: {
      discount: 0,
      old: undefined,
      current: product.price
    },
    release_date: ''
  })

  return (
    <>
      {categories.map((cat) => {
        const games = products
          ? products
              .filter((p: any) => p.category === cat.key)
              .map(adaptProduct)
          : []
        return (
          <ProductsList
            key={cat.key}
            games={games}
            title={cat.title}
            background={cat.background as 'gray' | 'black'}
            id={cat.key}
            isLoading={isLoading}
          />
        )
      })}
    </>
  )
}
export default Categories
