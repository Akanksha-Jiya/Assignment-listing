import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { WebinarService } from '../service/webinar.service';
import { Webinar } from '../models/webinar.model';

@Component({
  selector: 'app-upcoming-webinars',
  standalone: true,
  imports: [NgFor],
  templateUrl: './upcoming-webinars.component.html',
  styleUrls: ['./upcoming-webinars.component.css']
})
export class UpcomingWebinarsComponent {
  webinars: Webinar[] = [];
  constructor(private webinarService: WebinarService) {}
  
  ngOnInit(): void {
    this.webinars = this.webinarService.getUpcomingWebinars();
  }
}
