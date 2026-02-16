import { IsString, IsNumber, Min} from 'class-validator';

export class CreateProductDto {
  @IsString()
  productName: string; // banana
//  @IsNumber()
//   product_id:number
  
  @IsString()
  variety: string; // robusta, nendran

  @IsNumber()
  @Min(0)
  small: number;

  @IsNumber()
  @Min(0)
  medium: number;

  @IsNumber()
  @Min(0)
  big: number;
}
