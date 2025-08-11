import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of, tap, throwError} from 'rxjs';
import {EventModel} from '../models/event.model';
import {StorageService} from '../../core/services/storage.service';

@Injectable({
  providedIn: 'root'
})
export class EventManagementService {

  private httpClient = inject(HttpClient);
  private storageService = inject(StorageService);

  private storageKey = 'events';

  private readEvents(): EventModel[] {
    const events = this.storageService.getLocalStorage<EventModel[]>(this.storageKey);
    return events ?? [];
  }

  private saveEvents(events: EventModel[]): void {
    this.storageService.setLocalStorage(this.storageKey, events);
  }

  getEvents(): Observable<EventModel[]> {
    const events = this.readEvents();
    if (events.length > 0) {
      const eventsWithIsPublic = events.map(event => ({
        ...event,
        isPublic: event.isPublic ?? true
      }));
      return of(eventsWithIsPublic);
    } else {
      return this.httpClient.get<{ events: EventModel[] }>('https://hessadnani.com/api/mock.json').pipe(
        map(res => (res.events || []).map(event => ({
          ...event,
          isPublic: event.isPublic ?? true
        }))),
        tap(fetchedEvents => {
          this.saveEvents(fetchedEvents);
        }),
        catchError(() => of([]))
      );
    }
  }

  getEvent(id: string): Observable<EventModel> {
    const events = this.readEvents();
    const event = events.find(e => e.id === id);
    if (event) {
      return of(event);
    } else {
      return throwError(() => new Error(`Event with id "${id}" not found`));
    }
  }

  createEvent(data: Omit<EventModel, 'id'>): Observable<EventModel> {
    const events = this.readEvents();
    const newEvent: EventModel = {...data, id: crypto.randomUUID()};
    events.push(newEvent);
    this.saveEvents(events);
    return of(newEvent);
  }

  updateEvent(id: string, data: Partial<EventModel>): Observable<EventModel> {
    const events = this.readEvents();
    const index = events.findIndex(e => e.id === id);
    if (index === -1) {
      return throwError(() => new Error(`Event with id "${id}" not found`));
    }
    const updatedEvent = {...events[index], ...data};
    events[index] = updatedEvent;
    this.saveEvents(events);
    return of(updatedEvent);
  }

  deleteEvent(id: string): Observable<boolean> {
    const events = this.readEvents();
    const updatedEvents = events.filter(e => e.id !== id);
    if (events.length === updatedEvents.length) {
      return throwError(() => new Error(`Event with id "${id}" not found`));
    }
    this.saveEvents(updatedEvents);
    return of(true);
  }
}
