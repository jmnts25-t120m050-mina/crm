import { Contact } from './contact';

export interface Item {
  id: string | null;
  company_name: string;
  company_code: string | null;
  vat_code: string | null;
  address: string | null;
  email: string;
  phone: string | null;
  contacts: Contact[];
}
