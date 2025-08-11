import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  setLocalStorage(name: string, value: any): void {
    localStorage.setItem(name, JSON.stringify(value));
  }

  getLocalStorage<T>(name: string): T | null {
    try {
      const raw = localStorage.getItem(name);
      return raw ? JSON.parse(raw) as T : null;
    } catch {
      return null;
    }
  }

  removeLocalStorage(name: string): void {
    localStorage.removeItem(name);
  }

}
