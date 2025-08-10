import {Component, inject} from '@angular/core';
import {NzDescriptionsComponent, NzDescriptionsItemComponent} from 'ng-zorro-antd/descriptions';
import {NzImageViewComponent} from 'ng-zorro-antd/experimental/image';
import {NzImageGroupComponent} from 'ng-zorro-antd/image';
import {DatePipe, NgForOf, NgIf} from '@angular/common';
import {EventManagementService} from '../../../core/services/event-management.service';
import {ActivatedRoute} from '@angular/router';
import {EventModel} from '../../../common/models/event.model';

@Component({
  selector: 'app-event-details',
  imports: [
    NzDescriptionsComponent,
    NzDescriptionsItemComponent,
    NzImageViewComponent,
    NzImageGroupComponent,
    NgForOf,
    DatePipe,
    NgIf
  ],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.scss'
})
export class EventDetailsComponent {

  eventService = inject(EventManagementService)
  route = inject(ActivatedRoute)
  event: EventModel = null

  ngOnInit(): void {
    this.eventService.getEvent(
      this.route.snapshot.paramMap.get('id')
    ).subscribe(event => {
      console.log(event)
      this.event = event
    });
  }
}
