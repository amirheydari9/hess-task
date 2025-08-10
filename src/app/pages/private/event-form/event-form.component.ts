import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {FormBuilder} from '@angular/forms';
import {EventManagementService} from '../../../core/services/event-management.service';

@Component({
  selector: 'app-event-form',
  imports: [],
  templateUrl: './event-form.component.html',
  styleUrl: './event-form.component.scss'
})
export class EventFormComponent {

  isEditMode = false;
  id!: string;

  fb = inject(FormBuilder)
  route = inject(ActivatedRoute)
  eventService = inject(EventManagementService)

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') as string;
    if (this.id) {
      this.isEditMode = true;
      this.eventService.getEvent(this.id).subscribe(event => {
        console.log(event);
      });
    }

  }

}

