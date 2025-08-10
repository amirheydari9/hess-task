import {Component, inject} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {EventManagementService} from '../../../core/services/event-management.service';
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from 'ng-zorro-antd/form';
import {NzDatePickerComponent} from 'ng-zorro-antd/date-picker';
import {NzColDirective, NzRowDirective} from 'ng-zorro-antd/grid';
import {NzInputDirective} from 'ng-zorro-antd/input';
import {NzOptionComponent, NzSelectComponent} from 'ng-zorro-antd/select';
import {NzUploadChangeParam, NzUploadComponent, NzUploadFile} from 'ng-zorro-antd/upload';
import {NzSwitchComponent} from 'ng-zorro-antd/switch';
import {NzButtonComponent} from 'ng-zorro-antd/button';
import {NzIconDirective} from 'ng-zorro-antd/icon';
import {NzNotificationService} from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-event-form',
  imports: [
    NzFormItemComponent,
    NzFormLabelComponent,
    NzFormControlComponent,
    NzDatePickerComponent,
    NzRowDirective,
    NzColDirective,
    NzInputDirective,
    ReactiveFormsModule,
    NzSelectComponent,
    NzOptionComponent,
    NzUploadComponent,
    NzSwitchComponent,
    NzFormDirective,
    NzButtonComponent,
    NzIconDirective
  ],
  templateUrl: './event-form.component.html',
  styleUrl: './event-form.component.scss'
})
export class EventFormComponent {

  isEditMode = false;
  id!: string;
  form: FormGroup;
  primaryImageFileList: NzUploadFile[] = [];
  coverImageFileList: NzUploadFile[] = [];

  fb = inject(FormBuilder)
  route = inject(ActivatedRoute)
  eventService = inject(EventManagementService)
  notification = inject(NzNotificationService)

  ngOnInit() {
    this.form = this.fb.group({
      title: [null, Validators.required],
      description: [null],
      startDateTime: [null, Validators.required],
      endDateTime: [null, Validators.required],
      timezone: [null, Validators.required],
      venue: this.fb.group({
        address1: [null],
        city: [null],
        state: [null],
        postalZip: [null],
        country: [null],
        email: [null, Validators.email],
        latitude: [null],
        longitude: [null]
      }),
      primaryImage: [null],
      coverImage: [null],
      isPublic: [true]
    });
    this.id = this.route.snapshot.paramMap.get('id')
    if (this.id) {
      this.isEditMode = true;
      this.eventService.getEvent(this.id).subscribe(event => {
        console.log(event)
        this.form.patchValue(event)
      });
    }

  }

  beforeUpload = (file: NzUploadFile): boolean => {
    return false;
  };

  onPrimaryImageChange(info: NzUploadChangeParam): void {
    console.log(info)
    this.primaryImageFileList = info.fileList.slice(-1);
    this.form.patchValue({
      primaryImage: this.primaryImageFileList.length
        ? this.primaryImageFileList[0].originFileObj
        : null,
    });
  }

  onCoverImageChange(info: NzUploadChangeParam): void {
    this.coverImageFileList = info.fileList.slice(-1);
    this.form.patchValue({
      coverImage: this.coverImageFileList.length
        ? this.coverImageFileList[0].originFileObj
        : null,
    });
  }

  onSubmit(): void {
    if (this.isEditMode) {
      this.eventService.updateEvent(this.id, this.form.value).subscribe(event => {
        console.log(event)
        this.notification.success('success', 'venue update successfully');
      })
    } else {
      this.eventService.createEvent(this.form.value).subscribe(event => {
        console.log(event)
        this.notification.success('success', 'venue create successfully');
      })
    }

  }

}

