import { Component, signal } from '@angular/core';
import { Item } from '../../../models/item';
import { ItemService } from '../../../services/item-service';
import { consts } from '../../../consts';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth-service';

@Component({
  imports: [],
  selector: 'app-item-list',
  styleUrl: './item-list.css',
  templateUrl: './item-list.html',
})
export class ItemList {
  public items = signal<Item[]>([]);
  public loading = signal(true);

  constructor(private itemService: ItemService, private router: Router, private auth: AuthService) {
    if (!auth.loggedIn()) {
      router.navigate(['/auth']).then(_ => {});
    }
    this.itemService.get().subscribe({
      next: (data) => {
        this.loading.set(false);
        this.items.set(data);
      },
      error: () => {
        this.loading.set(false);
        alert(consts.LOAD_ERROR);
      }
    });
  }
}
