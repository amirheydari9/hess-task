import {Component, inject} from '@angular/core';
import {EventManagementService} from '../../../common/services/event-management.service';
import {EventModel} from '../../../common/models/event.model';
import {NzTableModule, NzThAddOnComponent} from 'ng-zorro-antd/table';
import {FormsModule} from '@angular/forms';
import {NzInputDirective} from 'ng-zorro-antd/input';
import {NzButtonComponent} from 'ng-zorro-antd/button';
import {Router} from '@angular/router';
import {NzIconDirective} from 'ng-zorro-antd/icon';
import {NzNotificationService} from 'ng-zorro-antd/notification';
import {DatePipe} from '@angular/common';


@Component({
  selector: 'app-event-management',
  imports: [
    NzTableModule,
    FormsModule,
    NzInputDirective,
    NzButtonComponent,
    NzThAddOnComponent,
    NzIconDirective,
    DatePipe
  ],
  templateUrl: './event-management.component.html',
  styleUrl: './event-management.component.scss'
})
export class EventManagementComponent {

  eventManagementService = inject(EventManagementService);
  notification = inject(NzNotificationService)
  router = inject(Router);

  events: EventModel[] = [];
  displayEvents: EventModel[] = [];
  loading = false;
  pageSize = 5;
  pageIndex = 1;
  total = 0;
  searchValue = '';
  listOfColumn = [
    {
      title: 'Title',
      priority: false,
    },
    {
      title: 'Start Date And Time',
      compare: (a: EventModel, b: EventModel) =>
        new Date().getTime() - new Date(b.startDateTime).getTime(),
      priority: 1
    },
    {
      title: 'Is Public',
      filterable: true,
      listOfFilter: [
        {text: 'true', value: true},
        {text: 'false', value: false}
      ],
      filterFn: (list: boolean[], item: EventModel) => list.some(name => item.isPublic === name)
    }
  ];

  ngOnInit(): void {
    this.loadData()
  }

  loadData(): void {
    this.loading = true;
    setTimeout(() => {
      this.eventManagementService.getEvents().subscribe(events => {
        this.events = events
        this.total = this.events.length;
        const maxPage = Math.ceil(this.total / this.pageSize);
        if (this.pageIndex > maxPage) {
          this.pageIndex = maxPage || 1;
        }
        this.filterAndPage();
        this.loading = false;
      })
    }, 1000);
  }

  filterAndPage(): void {
    let filtered = this.events;
    if (this.searchValue) {
      const val = this.searchValue.toLowerCase();
      filtered = this.events.filter(event =>
        event.title.toLowerCase().includes(val)
      );
    }
    this.total = filtered.length;
    const startIndex = (this.pageIndex - 1) * this.pageSize;
    this.displayEvents = filtered.slice(startIndex, startIndex + this.pageSize);
  }

  onPageChange(page: number): void {
    this.pageIndex = page;
    this.filterAndPage();
  }

  onSearch(): void {
    this.pageIndex = 1;
    this.filterAndPage();
  }

  createEvent(): void {
    this.router.navigate(['/p/create-event']);
  }

  editEvent(event: EventModel): void {
    this.router.navigate(['/p/edit-event', event.id]);
  }

  viewDetails(event: EventModel): void {
    this.router.navigate(['/p/event-details', event.id]);
  }

  deleteEvent(event: EventModel): void {
    this.eventManagementService.deleteEvent(event.id).subscribe(() => {
      this.notification.success('success', 'event delete successfully');
      this.loadData()
    })
  }

}
