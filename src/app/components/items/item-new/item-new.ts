import { Component, signal } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { consts } from '../../../consts';
import { ItemService } from '../../../services/item-service';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-item-new',
  styleUrl: './item-new.css',
  templateUrl: './item-new.html',
})
export class ItemNew {
  public newItemForm: FormGroup;
  public loading = signal(false);

  constructor(private itemService: ItemService, private router: Router) {
    this.newItemForm = new FormGroup({
      company_name: new FormControl(
        null,
        [Validators.required, Validators.minLength(2), Validators.maxLength(30)],
        [],
      ),
      company_code: new FormControl(
        null,
        [Validators.pattern("\\d+")],
        []
      ),
      vat_code: new FormControl(
        null,
        [Validators.pattern(consts.VAT_CODE_REGEX)],
        []
      ),
      address: new FormControl(null, [], []),
      email: new FormControl(
        null,
        [Validators.required, Validators.email],
        []
      ),
      phone: new FormControl(
        '+37065312345',
        [Validators.pattern(consts.PHONE_REGEX)],
        []
      ),
      contacts: new FormArray([]),
    });
  }

  get contacts() {
    return (this.newItemForm.get("contacts") as FormArray).controls;
  }

  public addContact() {
    (this.newItemForm.get('contacts') as FormArray).push(
      new FormGroup({
        first_name: new FormControl(null, [Validators.required], []),
        last_name: new FormControl(null, [Validators.required], []),
        position: new FormControl(null, [], []),
        phone: new FormControl('+37065312345', [Validators.pattern(consts.PHONE_REGEX)], []),
      }),
    );
  }

  public removeContact() {
    (this.newItemForm.get('contacts') as FormArray).removeAt(-1);
  }

  public submit() {
    this.loading.set(true);
    this.itemService.add(this.newItemForm.value).subscribe({
      next: () => {
        this.loading.set(false);
        /* requestAnimationFrame(() => {
          setTimeout(() => {
            alert(consts.SUBMIT_OK);
            this.router.navigate(['']).then((_) => {});
          }, 0);
        }); */
        alert(consts.SUBMIT_OK);
        this.router.navigate(['']).then((_) => {});
      },
      error: () => {
        this.loading.set(false);
        alert(consts.SUBMIT_ERROR);
      }
    });
  }

  protected readonly consts = consts;
}
