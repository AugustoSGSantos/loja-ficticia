import Tag from '../Tag'
import Button from '../Button'
import Loader from '../Loader'

import { useGetProductsQuery } from '../../services/api'
import { parseToBrl } from '../../utils'

import * as S from './styles'

const Banner = () => {
  const { data: products, isLoading } = useGetProductsQuery()
  if (isLoading || !products || products.length === 0) return <Loader />
  // Seleciona um produto aleatório
  const product = products[Math.floor(Math.random() * products.length)]
  // Adapta para o formato esperado
  const game = {
    id: product.id,
    name: product.title,
    media: {
      cover: product.image
    },
    prices: {
      old: product.price * 1.2,
      current: product.price
    }
  }
  return (
    <S.Image style={{ backgroundImage: `url(${game.media.cover})` }}>
      <div className="container">
        <Tag size="big">Destaque do Dia</Tag>
        <div>
          <S.Title>{game.name}</S.Title>
          <S.Prices>
            De <span>{parseToBrl(game.prices.old)}</span> <br />
            por apenas {parseToBrl(game.prices.current)}
          </S.Prices>
        </div>
        <Button
          type="link"
          to={`/product/${game.id}`}
          title="Clique aqui para aproveitar essa oferta"
        >
          Aproveitar
        </Button>
      </div>
    </S.Image>
  )
}

export default Banner
