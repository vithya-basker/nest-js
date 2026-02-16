
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductStock } from '../products/products.entity';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductStock)
    private readonly repo: Repository<ProductStock>,
  ) {}

  async findAll() {
    return this.repo.find();
  }

  // New method to get only logged-in user's products
  async findAllByUser(userId: number) {
    return this.repo.find({ where: { userId }, order: { id: 'ASC' }});
  }

  async createProduct(dto: CreateProductDto, userId: number) {
    const totalFruits = dto.small + dto.medium + dto.big;

    const productstock = this.repo.create({
      productName: dto.productName,
      variety: dto.variety,
      small: dto.small,
      medium: dto.medium,
      big: dto.big,
      total: totalFruits,
      userId,
    });

    return this.repo.save(productstock);
  }

  async updateProduct(id: number, dto: CreateProductDto,userId:number) {
    const product = await this.repo.findOne({ where: { id,userId } });          //onely user products
    if (!product) throw new NotFoundException('product not found');

    product.productName = dto.productName;
    product.variety = dto.variety;
    product.small = dto.small;
    product.medium = dto.medium;
    product.big = dto.big;
    product.total = dto.small + dto.medium + dto.big;

    return this.repo.save(product);
  }

  async deleteProduct(id: number) {
    const product = await this.repo.findOne({ where: { id }});
    if (!product) throw new NotFoundException('product not found');

    await this.repo.delete(id);
    return { message: 'product deleted successfully' };
  }
}
