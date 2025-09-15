import { Component } from '@angular/core';
import { WebinarService } from '../service/webinar.service';
import { Webinar } from '../models/webinar.model';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-live-webinars',
  standalone: true,
  imports: [NgFor],
  templateUrl: './live-webinars.component.html',
  styleUrl: './live-webinars.component.css'
})
export class LiveWebinarsComponent {
 webinars: Webinar[] = [];
  constructor(private webinarService: WebinarService) {}
  
    ngOnInit(): void {
      this.webinars = this.webinarService.getLiveWebinars();
    }
}
