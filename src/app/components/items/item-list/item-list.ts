import { Component, signal } from '@angular/core';
import { Item } from '../../../models/item';
import { ItemService } from '../../../services/item-service';
import { consts } from '../../../consts';

@Component({
  imports: [],
  selector: 'app-item-list',
  styleUrl: './item-list.css',
  templateUrl: './item-list.html',
})
export class ItemList {
  public items = signal<Item[]>([]);

  constructor(private itemService: ItemService) {
    this.itemService.get().subscribe({
      next: (data) => {
        this.items.set(data);
      },
      error: () => {
        alert(consts.LOAD_ERROR);
      }
    });
  }
}
