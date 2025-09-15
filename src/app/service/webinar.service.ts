import { Injectable } from '@angular/core';
import { Webinar } from '../models/webinar.model';
import { SuggestedWebinar } from '../models/suggested-webinars.model';

@Injectable({
  providedIn: 'root'
})
export class WebinarService {

  getLiveWebinars(): Webinar[] {
    return [
      {
        id: 1,
        title: 'Controversies in Bipolar 1 Disorder (BP-1): Implications for Asthma',
        by: 'PDGI Indonesia',
        credits: '2 Credits',
        highlight: 'Manage chronic and complex diseases',
        videoUrl: 'video1.mp4',
        duration: '24:50',
        action: 'Watch now',
        type: 'live'
      },
      {
        id: 2,
        title: 'Virus is like any other respiratory virus that causes common',
        by: 'GSK',
        credits: '1.5 Credits (Expiring in 23h 30m)',
        highlight: 'Manage chronic and complex diseases',
        videoUrl: 'video2.mp4',
        duration: '24:50',
        action: 'Watch now',
        type: 'live'
      },
      {
        id: 3,
        title: 'Virus is like any other respiratory virus that causes common',
        by: 'Bayer',
        credits: '2 Credits',
        highlight: 'Manage chronic and complex diseases',
        videoUrl: 'video3.mp4',
        duration: '24:50',
        action: 'Watch now',
        type: 'live'
      }
    ];
  }

 getUpcomingWebinars(): Webinar[] {
    return [
      {
        id: 1,
        title: 'The Covid19 Management of Parox Health caretine',
        by: 'PDGI Indonesia',
        credits: '1.5 Credits (Expiring in 20 days)',
        highlight: 'Manage chronic and complex diseases',
        thumbnailUrl: 'upcoming_Img1.jpg',
        action: 'Notify me',
        type: 'upcoming',
        goesLiveOn: '7 Jan 2025, 12:30 PM',
        duration: ''
      },
      {
        id: 2,
        title: 'Perspectives in The Covid19 Management of Parox Health',
        by: 'PDGI Indonesia',
        credits: '2 Credits',
        highlight: 'Manage chronic and complex diseases',
        thumbnailUrl: 'upcoming_Img2.jpeg',
        action: 'Notify me',
        type: 'upcoming',
        goesLiveOn: '7 Jan 2025, 12:30 PM',
        duration: ''
      },
      {
        id: 3,
        title: 'The Covid19 Management of Parox Health caretine',
        by: 'PDGI Indonesia',
        credits: '2 Credits',
        highlight: 'Manage chronic and complex diseases',
        thumbnailUrl: 'upcoming_Img3.jpg',
        action: 'Notify me',
        type: 'upcoming',
        goesLiveOn: '7 Jan 2025, 12:30 PM',
        duration: ''
      }
    ];
  }

  getCardiologyWebinars(): Webinar[] {
  return [
    {
      id: 1,
      title: 'More Than Skin Deep: Treating Eczema and Allergy',
      by: 'PDGI Indonesia',
      credits: '2 Credits',
      highlight: 'Diclofenac in post operative pain management',
      videoUrl: 'video3.mp4',  
      duration: '24:50',
      action: 'Watch now',
      type: 'cardiology'
    },
    {
      id: 2,
      title: 'New Perspectives in The Covid19 Management of Parox Health caretine',
      by: 'PDGI Indonesia',
      credits: '3 Credits',
      highlight: 'Diclofenac in post operative pain management',
      thumbnailUrl: 'cardio_Img2.jpg', 
      action: 'Notify me',
      goesLiveOn: '7 Jan 2025, 12:30 PM',
      type: 'cardiology'
    },
    {
      id: 3,
      title: 'Metapneumovirus is like any other respiratory virus that causes common',
      by: 'Bayer Indonesia',
      credits: '1.5 Credits (till 15 Dec 2024)',
      highlight: 'Diclofenac in post operative pain management',
      videoUrl: 'video5.mp4', 
      duration: '24:50',
      action: 'Watch now',
      type: 'cardiology'
    }
  ];
}

  getWebinarsYouMayLike(): SuggestedWebinar[] {
    return [
      {
        id: 1,
        title: 'Perspectives in The Covid19 Management of Parox Health caretine',
        by: 'PDGI Indonesia',
        credits: '1.5 Credits',
        expiring: 'Expiring in 23h 30m',
        highlight: 'Manage chronic and complex diseases',
        thumbnailUrl: 'suggested_webinar2.jpg',
        duration: '24:50',
        likes: 20,
        comments: 12,
        views: 750,
        action: 'Follow'
      },
      {
        id: 2,
        title: 'More Than Skin Deep: Treating Eczema and Allergy',
        by: 'PDGI Indonesia',
        credits: '2 Credits',
        expiring: 'Expiring in 12 days',
        highlight: 'Manage chronic and complex diseases',
        thumbnailUrl: 'upcoming_Img1.jpg',
        duration: '24:50',
        likes: 20,
        comments: 12,
        views: 750,
        action: 'Follow'
      },
      {
        id: 3,
        title: 'New Perspectives in The Covid19 Management of Parox Health caretine',
        by: 'PDGI Indonesia',
        credits: '2 Credits',
        expiring: 'Expiring in 12 days',
        highlight: 'Manage chronic and complex diseases',
        thumbnailUrl: 'upcoming_Img2.jpeg',
        duration: '24:50',
        likes: 20,
        comments: 11,
        views: 750,
        action: 'Follow'
      },
      {
        id: 4,
        title: 'Pemeriksaan Rotavirus Pada Feses',
        by: 'PDGI Indonesia',
        credits: '3 Credits',
        highlight: 'Manage chronic and complex diseases',
        thumbnailUrl: 'upcoming_Img3.jpg',
        duration: '24:50',
        likes: 20,
        comments: 12,
        views: 750,
        action: 'Follow'
      }
   ];
  }
}
