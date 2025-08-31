import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

type Product = {
  id: number
  price: number
}

type PurchasePayload = {
  products: Product[]
  billing: {
    name: string
    email: string
    document: string
  }
  delivery: {
    email: string
  }
  payment: {
    card: {
      active: boolean
      owner?: {
        name: string
        document: string
      }
      name?: string
      number?: string
      expires?: {
        month: number
        year: number
      }
      code?: number
    }
    installments: number
  }
}

type PurchaseResponse = {
  orderId: string
}

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://fakestoreapi.com/'
  }),
  endpoints: (builder) => ({
    getProducts: builder.query<any[], void>({
      query: () => 'products'
    }),
    purchase: builder.mutation<PurchaseResponse, PurchasePayload>({
      // Simula uma compra sem integração real
      query: (body) => ({
        url: 'carrinho-mock',
        method: 'POST',
        body
      })
    })
  })
})




export const { useGetProductsQuery, usePurchaseMutation } = api
export default api
