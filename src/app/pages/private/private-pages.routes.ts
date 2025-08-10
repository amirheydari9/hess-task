import {Routes} from "@angular/router";
import {PrivatePagesComponent} from "./private-pages.component";

export const PRIVATE_PAGES_ROUTES: Routes = [
  {
    path: "",
    component: PrivatePagesComponent,
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "dashboard",
      },
      {
        path: "event-management",
        loadComponent: () => import('./event-management/event-management.component').then(m => m.EventManagementComponent)
      },
      {
        path: "event-details/:id",
        loadComponent: () => import('./event-details/event-details.component').then(m => m.EventDetailsComponent)
      },
      {
        path: "create-event",
        loadComponent: () => import('./event-form/event-form.component').then(m => m.EventFormComponent)
      },
      {
        path: "edit-event/:id",
        loadComponent: () => import('./event-form/event-form.component').then(m => m.EventFormComponent)
      }
    ],
  },
];
