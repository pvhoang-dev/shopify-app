import { Injectable } from '@nestjs/common'
import { ShopifyService } from 'src/shared/services/shopify.service'
import { GET_PRODUCTS_QUERY } from './gql/product'
import { GraphqlClient } from '@shopify/shopify-api'

@Injectable()
export class ProductService {
  constructor(private readonly shopify: ShopifyService) {}

  async fetchProductsGQL(gqlClient: GraphqlClient) {
    const variables = {
      first: 10,
    }

    const products = await gqlClient.request(GET_PRODUCTS_QUERY, {
      variables,
    })
    return products.data.products.nodes
  }
}
