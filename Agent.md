# Event Management Angular Components Documentation

## Overview
This document describes the Angular components and services related to Event Management module.  
It includes `EventManagementComponent`, `EventFormComponent`, and `EventDetailsComponent`, along with their main properties, methods, and behaviors.

---

## Components

### 1. EventManagementComponent

**Selector:** `app-event-management`  
**Purpose:**
- Displays a paginated and searchable table of events.
- Allows filtering, editing, creating, viewing details, and deleting events.

**Key Features:**
- Uses Angular's `inject()` to get dependencies (`EventManagementService`, `NzNotificationService`, `Router`).
- Supports pagination with `pageSize` and `pageIndex`.
- Filters events based on search input and filters like "Is Public".
- Calls event service to get, delete events and handles user navigation.

**Important Methods:**
- `loadData()` - Fetches events from the server and initializes pagination.
- `filterAndPage()` - Filters and slices the event list for current page.
- `onPageChange(page: number)` - Updates page and refreshes displayed events.
- `onSearch()` - Resets page index and filters based on search value.
- `createEvent()`, `editEvent(event)`, `viewDetails(event)` - Navigate to related routes.
- `deleteEvent(event)` - Deletes event and shows success notification.

---

### 2. EventFormComponent

**Selector:** `app-event-form`  
**Purpose:**
- Provides a reactive form for creating or editing an event.
- Handles file uploads for primary and cover images, converting them to base64.
- Validates required fields including nested `venue` details.
- Supports toggling between create and edit mode based on route params.

**Key Features:**
- Uses `FormBuilder` to build a complex nested form.
- Injects necessary services (`EventManagementService`, `NzNotificationService`, `FileUtilService`).
- Handles file upload and removal with preview and conversion.
- Converts dates to ISO string before submission.
- Shows success notification on create or update.
- Resets form after successful creation.

**Important Methods:**
- `beforeUploadPrimaryImage(file)` and `beforeUploadCoverImage(file)` - Convert uploaded files to base64.
- `removePrimaryFile()`, `removeCoverFile()` - Clear respective files and form controls.
- `onSubmit()` - Submits form data to create or update an event.

---

### 3. EventDetailsComponent

**Selector:** `app-event-details`  
**Purpose:**
- Displays detailed information about a single event.
- Fetches event data based on route parameter `id`.

**Key Features:**
- Uses Angular's inject and activated route to fetch event data.
- Displays event details including images with image viewer support.

**Important Methods:**
- `ngOnInit()` - Loads event details on component initialization.

---

## Services

### EventManagementService (Referenced)

- Provides methods like `getEvents()`, `getEvent(id)`, `createEvent(payload)`, `updateEvent(id, payload)`, `deleteEvent(id)`.
- Returns observables for API calls.
- Used throughout components to manage event data lifecycle.

---

## Dependencies & Libraries Used

- Angular core and forms modules
- Ng-Zorro Ant Design UI components (Table, Form, Button, Icon, Notification, Upload, DatePicker, etc.)
- Angular Router
- Angular Common (DatePipe)
- Custom services (`EventManagementService`, `FileUtilService`)

---

## Notes

- Pagination is client-side with page size 5 by default.
- Event filtering includes search by title and filtering by public/private status.
- File uploads are converted to base64 before being set in form controls.
- Date fields are converted to ISO strings for backend compatibility.
- Notifications use `NzNotificationService` for user feedback.

---

## Example Usage

Navigate to events list: `/p/events-management`  
Create new event: `/p/create-event`  
Edit existing event: `/p/edit-event/:id`  
View event details: `/p/event-details/:id`

---

**End of Documentation**
