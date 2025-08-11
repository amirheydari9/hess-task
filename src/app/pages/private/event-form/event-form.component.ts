import {Component, inject, ViewChild} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {FormBuilder, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators} from '@angular/forms';
import {EventManagementService} from '../../../common/services/event-management.service';
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from 'ng-zorro-antd/form';
import {NzDatePickerComponent} from 'ng-zorro-antd/date-picker';
import {NzColDirective, NzRowDirective} from 'ng-zorro-antd/grid';
import {NzInputDirective} from 'ng-zorro-antd/input';
import {NzOptionComponent, NzSelectComponent} from 'ng-zorro-antd/select';
import {NzUploadComponent, NzUploadFile} from 'ng-zorro-antd/upload';
import {NzSwitchComponent} from 'ng-zorro-antd/switch';
import {NzButtonComponent} from 'ng-zorro-antd/button';
import {NzIconDirective} from 'ng-zorro-antd/icon';
import {NzNotificationService} from 'ng-zorro-antd/notification';
import {NgIf} from '@angular/common';
import {FileUtilService} from '../../../core/services/file-util.service';
import {NzInputNumberComponent} from 'ng-zorro-antd/input-number';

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
    NzIconDirective,
    NgIf,
    NzInputNumberComponent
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
  fileUtilService = inject(FileUtilService)

  @ViewChild(FormGroupDirective) formGroupDirective!: FormGroupDirective;


  ngOnInit() {
    this.form = this.fb.group({
      title: [null, Validators.required],
      description: [null],
      startDateTime: [null, Validators.required],
      endDateTime: [null, Validators.required],
      timezone: [null, Validators.required],
      venue: this.fb.group({
        address1: [null, Validators.required],
        city: [null, Validators.required],
        state: [null, Validators.required],
        postalZip: [null, Validators.required],
        country: [null, Validators.required],
        email: [null, [Validators.required, Validators.email]],
        latitude: [null, Validators.required],
        longitude: [null, Validators.required]
      }),
      primaryImageUrl: [null, Validators.required],
      coverImageUrl: [null, Validators.required],
      isPublic: [true]
    });
    this.id = this.route.snapshot.paramMap.get('id')
    if (this.id) {
      this.isEditMode = true;
      this.eventService.getEvent(this.id).subscribe(event => {
        this.form.patchValue(event)
      });
    }

  }

  beforeUploadPrimaryImage = (file: NzUploadFile) => {
    this.primaryImageFileList = [file];
    this.fileUtilService.toBase64(file as any)
      .then(base64 => {
        this.form.controls['primaryImageUrl'].setValue(base64);
      })
      .catch(err => console.error('Error converting to base64', err));
    return false;
  };

  removePrimaryFile = () => {
    this.primaryImageFileList = [];
    this.form.controls['primaryImageUrl'].setValue(null);
    return true
  };

  beforeUploadCoverImage = (file: NzUploadFile) => {
    this.coverImageFileList = [file];
    this.fileUtilService.toBase64(file as any)
      .then(base64 => {
        this.form.controls['coverImageUrl'].setValue(base64);
      })
      .catch(err => console.error('Error converting to base64', err));
    return false;
  };

  removeCoverFile = () => {
    this.coverImageFileList = [];
    this.form.controls['coverImageUrl'].setValue(null);
    return true
  };


  onSubmit(): void {
    const payload = {
      ...this.form.value,
      startDateTime: new Date(this.form.controls['startDateTime'].value).toISOString(),
      endDateTime: new Date(this.form.controls['endDateTime'].value).toISOString(),
    }

    if (this.isEditMode) {
      this.eventService.updateEvent(this.id, payload).subscribe(event => {
        console.log(event)
        this.notification.success('success', 'venue update successfully');
      })
    } else {
      this.eventService.createEvent(payload).subscribe(event => {
        console.log(event)
        this.formGroupDirective.resetForm({
          isPublic: true
        });
        console.log(this.form.value)
        this.notification.success('success', 'venue create successfully');
      })
    }

  }

}

