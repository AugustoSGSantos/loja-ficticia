import Banner from '../../components/Banner'

import ProductsList from '../../components/ProductsList'


import { useGetProductsQuery } from '../../services/api'


const Home = () => {
  const { data: products, isLoading } = useGetProductsQuery();

  // Adapta os produtos da Fake Store API para o formato esperado pelo ProductsList
  const fakeGames = products?.map((product: any) => ({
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
      gallery: [
        { type: 'image' as const, url: product.image }
      ]
    },
    prices: {
      discount: 0,
      old: undefined,
      current: product.price
    },
    release_date: ''
  })) || [];

  return (
    <>
      <Banner />
      <ProductsList
        games={fakeGames}
        title="Produtos"
        background="gray"
        id="products"
        isLoading={isLoading}
      />
    </>
  );
}

export default Home
