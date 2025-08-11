import {inject, Injectable} from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of, tap, throwError} from 'rxjs';
import {EventModel} from '../../common/models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventManagementService {

  httpClient = inject(HttpClient);
  private storageKey = 'events';

  private readEvents(): EventModel[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveEvents(events: EventModel[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(events));
  }

  getEvents(): Observable<EventModel[]> {
    const raw = localStorage.getItem(this.storageKey);
    const events: EventModel[] = raw ? JSON.parse(raw) : [];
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
          localStorage.setItem(this.storageKey, JSON.stringify(fetchedEvents));
        }),
        catchError(() => of([]))
      );
    }
  }


  getEvent(id: string): Observable<EventModel> {
    try {
      const events = this.readEvents();
      const event = events.find(e => e.id === id);
      if (event) {
        return of(event);
      } else {
        return throwError(() => new Error(`Event with id "${id}" not found`));
      }
    } catch {
      return throwError(() => new Error('Failed to read events from localStorage'));
    }
  }

  createEvent(data: Omit<EventModel, 'id'>): Observable<EventModel> {
    try {
      const events = this.readEvents();
      const newEvent: EventModel = {...data, id: crypto.randomUUID()};
      events.push(newEvent);
      this.saveEvents(events);
      return of(newEvent);
    } catch {
      return throwError(() => new Error('Failed to create event'));
    }
  }

  updateEvent(id: string, data: Partial<EventModel>): Observable<EventModel> {
    try {
      const events = this.readEvents();
      const index = events.findIndex(e => e.id === id);
      if (index === -1) {
        return throwError(() => new Error(`Event with id "${id}" not found`));
      }
      const updatedEvent = {...events[index], ...data};
      events[index] = updatedEvent;
      this.saveEvents(events);
      return of(updatedEvent);
    } catch {
      return throwError(() => new Error('Failed to update event'));
    }
  }

  deleteEvent(id: string): Observable<boolean> {
    try {
      const events = this.readEvents();
      const updatedEvents = events.filter(e => e.id !== id);
      if (events.length === updatedEvents.length) {
        return throwError(() => new Error(`Event with id "${id}" not found`));
      }
      this.saveEvents(updatedEvents);
      return of(true);
    } catch {
      return throwError(() => new Error('Failed to delete event'));
    }
  }


}
