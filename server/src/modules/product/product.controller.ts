import { Controller, Get } from '@nestjs/common'
import { ProductService } from './product.service'
import { ShopClient } from '@/decorators/shop-client.decorator'

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async fetchProducts(@ShopClient('gql') gqlClient) {
    const products = await this.productService.fetchProductsGQL(gqlClient)
    return products || []
  }
}
