import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Webinar } from '../models/webinar.model';
import { WebinarService } from '../service/webinar.service';

@Component({
  selector: 'app-cardiology-webinars',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './cardiology-webinars.component.html',
  styleUrls: ['./cardiology-webinars.component.css']
})
export class CardiologyWebinarsComponent {
  webinars: Webinar[] = [];
  constructor(private webinarService: WebinarService) {}

  ngOnInit(): void {
    this.webinars = this.webinarService.getCardiologyWebinars();
  }
}
