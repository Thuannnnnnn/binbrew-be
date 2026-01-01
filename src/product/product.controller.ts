import {
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Body,
  Param,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { Product } from './entities/product.entity';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async getProducts() {
    return await this.productService.findAllProducts();
  }

  @Get(':productID')
  async getProductById(@Param('productID') productID: string) {
    return await this.productService.findProductById(productID);
  }

  @Post()
  async createProduct(@Body() product: Product) {
    return await this.productService.createProduct(product);
  }

  @Put(':productID')
  async updateProduct(
    @Param('productID') productID: string,
    @Body() product: Product,
  ) {
    return await this.productService.updateProduct(productID, product);
  }

  @Delete(':productID')
  async deleteProduct(@Param('productID') productID: string) {
    return await this.productService.deleteProduct(productID);
  }
}
