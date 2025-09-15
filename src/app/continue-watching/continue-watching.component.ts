import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Webinar } from '../models/webinar.model';

@Component({
  selector: 'app-continue-watching',
  standalone: true,
  imports: [NgFor],
  templateUrl: './continue-watching.component.html',
  styleUrl: './continue-watching.component.css'
})
export class ContinueWatchingComponent {
  webinars: Webinar[] = [
    {
      title: 'New Perspectives in The Covid19 Management',
      by: 'Pfizer Indonesia',
      duration: '10 min left',
      videoUrl: 'video4.mp4'
    },
    {
      title: 'Perspectives in The Covid19 Management',
      by: 'Bayer',
      duration: '10 min left',
      videoUrl: 'video4.mp4'
    },
    {
      title: 'New Perspectives in The 12',
      by: 'Bayer',
      duration: '10 min left',
      videoUrl: 'video4.mp4'
    },
    {
      title: 'New Perspectives in The 12',
      by: 'Pfizer Indonesia',
      duration: '10 min left',
      videoUrl: 'video4.mp4'
    },
      {
      title: 'New Perspectives in The Covid19 Management',
      by: 'Pfizer Indonesia',
      duration: '10 min left',
      videoUrl: 'video4.mp4'
    }
  ];
}
