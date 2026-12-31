import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateItemDto {
  @IsString()
  @IsNotEmpty({ message: 'Title must not be empty' })
  @MaxLength(200, { message: 'Title must not exceed 200 characters' })
  title: string;

  @IsString()
  @MaxLength(1000, { message: 'Description must not exceed 1000 characters' })
  description: string;
}
