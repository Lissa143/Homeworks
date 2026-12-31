import { Injectable } from '@nestjs/common';
import { Item } from './interfaces/item.interface';
import { CreateItemDto } from './dto/create-item.dto';

let nextId = 1;

@Injectable()
export class ItemsService {
  private items: Item[] = [];

  findAll(): Item[] {
    return this.items;
  }

  create(dto: CreateItemDto): Item {
    const item: Item = {
      id: String(nextId++),
      title: dto.title,
      description: dto.description,
      createdAt: new Date(),
    };
    this.items.push(item);
    return item;
  }
}
