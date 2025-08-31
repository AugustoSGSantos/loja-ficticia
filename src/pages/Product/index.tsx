import { useParams } from 'react-router-dom'

import Hero from '../../components/Hero'
import Section from '../../components/Section'
import Gallery from '../../components/Gallery'
import Loader from '../../components/Loader'

import { useGetProductsQuery } from '../../services/api'

type GameParams = {
  id: string
}

const Product = () => {
  const { id } = useParams() as GameParams
  const { data: products, isLoading } = useGetProductsQuery()
  // Busca o produto pelo id
  const product = products?.find((p: any) => String(p.id) === id)
  if (isLoading || !product) return <Loader />

  // Adapta o produto para o formato Game
  const game = {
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
  }

  return (
    <>
      <Hero game={game} />
      <Section title="Sobre o jogo" background="black">
        <p>{game.description}</p>
      </Section>
      <Section title="Mais detalhes" background="gray">
        <p>
          <b>Plataforma: </b>
          {game.details.system} <br />
          <b>Desenvolvedor:</b> {game.details.developer} <br />
          <b>Editora:</b> {game.details.publisher} <br />
          <b>Idiomas:</b> O jogo oferece suporte a diversos idiomas, incluindo {game.details.languages.join(', ')}
        </p>
      </Section>
      <Gallery
        name={game.name}
        defaultCover={game.media.cover}
        items={game.media.gallery}
      />
    </>
  )
}

export default Product
