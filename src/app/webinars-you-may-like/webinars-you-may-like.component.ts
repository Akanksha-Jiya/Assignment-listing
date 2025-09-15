import { Component, OnInit } from '@angular/core';
import { Webinar } from '../models/webinar.model';
import { WebinarService } from '../service/webinar.service';
import { NgFor, NgIf } from '@angular/common';
import { SuggestedWebinar } from '../models/suggested-webinars.model';


@Component({
  selector: 'app-webinars-you-may-like',
  imports:[NgFor, NgIf],
  templateUrl: './webinars-you-may-like.component.html',
  styleUrls: ['./webinars-you-may-like.component.css']
})
export class WebinarsYouMayLikeComponent implements OnInit {
  webinars: SuggestedWebinar[] = [];
  constructor(private webinarService: WebinarService) {}

  ngOnInit(): void {
    this.webinars = this.webinarService.getWebinarsYouMayLike();
  }
}
