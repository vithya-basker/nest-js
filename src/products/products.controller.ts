

import { Controller, Post, Body, Get, Delete, Put, Param, UseGuards, Request } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateProductDto, @Request() req) {
    const userId = req.user.userId;
    return this.productsService.createProduct(dto, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  getAllProducts(@Request() req:any) {
    const userId = req.user.userId;
    return this.productsService.findAllByUser(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: CreateProductDto, @Request() req, ) {
    const userId = req.user.userId;
    return this.productsService.updateProduct(Number(id), dto,userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.productsService.deleteProduct(Number(id));
  }
}

