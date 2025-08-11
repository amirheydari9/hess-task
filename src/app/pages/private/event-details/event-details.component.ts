import {Component, inject} from '@angular/core';
import {NzDescriptionsComponent, NzDescriptionsItemComponent} from 'ng-zorro-antd/descriptions';
import {NzImageModule} from 'ng-zorro-antd/image';
import {DatePipe, NgIf} from '@angular/common';
import {EventManagementService} from '../../../common/services/event-management.service';
import {ActivatedRoute} from '@angular/router';
import {EventModel} from '../../../common/models/event.model';
import {NzImageViewComponent} from 'ng-zorro-antd/experimental/image';

@Component({
  selector: 'app-event-details',
  imports: [
    NzDescriptionsComponent,
    NzDescriptionsItemComponent,
    DatePipe,
    NgIf,
    NzImageModule,
    NzImageViewComponent
  ],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.scss'
})
export class EventDetailsComponent {

  eventService = inject(EventManagementService)
  route = inject(ActivatedRoute)
  event: EventModel

  ngOnInit(): void {
    this.eventService.getEvent(
      this.route.snapshot.paramMap.get('id')
    ).subscribe(event => {
      this.event = event
    });
  }
}
