import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
// import { ProductsMiddleware } from './product.middleware';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductStock } from './products.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ProductStock])],
  controllers: [ProductsController],
  providers: [ProductsService],
 
})
export class ProductsModule {}
  
