import {Component, inject} from '@angular/core';
import {EventManagementService} from '../../../core/services/event-management.service';
import {EventModel} from '../../../common/models/event.model';

@Component({
  selector: 'app-event-management',
  imports: [],
  templateUrl: './event-management.component.html',
  styleUrl: './event-management.component.scss'
})
export class EventManagementComponent {

  eventManagementService = inject(EventManagementService);
  events: EventModel[] = [];

  ngOnInit(): void {
    this.eventManagementService.getEvents().subscribe(events => {
      this.events = events
    })
  }
}
