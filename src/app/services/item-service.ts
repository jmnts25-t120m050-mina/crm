import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Item } from '../models/item';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';

@Service()
export class ItemService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  public get() {
    return this.http.get<{ [key: string]: Item }>(this.apiUrl + '.json').pipe(
      map((data) => {
        const result: Item[] = [];
        for (let id in data) {
          result.push({
            id: id,
            company_name: data[id].company_name,
            company_code: data[id].company_code,
            vat_code: data[id].vat_code,
            address: data[id].address,
            email: data[id].email,
            phone: data[id].phone,
            contacts: data[id].contacts
          });
        }

        return result;
      }),
    );
  }

  public add(item: Item) {
    return this.http.post(this.apiUrl + '.json', item);
  }
}
