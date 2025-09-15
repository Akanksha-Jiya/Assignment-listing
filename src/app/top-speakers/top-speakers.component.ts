import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Speaker } from '../models/speaker.model';

@Component({
  selector: 'app-top-speakers',
  standalone: true,
  imports:[NgIf, NgFor],
  templateUrl: './top-speakers.component.html',
  styleUrls: ['./top-speakers.component.css']
})
export class TopSpeakersComponent {
  speakers: Speaker[] = [
    {
      id: 1,
      name: 'Dr Chong wui',
      specialization: 'Gastrologist, General Physician',
      imageUrl: 'speaker_Img.jpg',
      isLive: true
    },
    {
      id: 2,
      name: 'Dr Wuyama Guramg',
      specialization: 'Gastroenterologist, Surgeon',
      imageUrl: 'speaker_Img.jpg'
    },
    {
      id: 3,
      name: 'Dr Wuyama Guramg',
      specialization: 'Gastroenterologist, Surgeon',
      imageUrl: 'speaker_Img.jpg'
    },
    {
      id: 4,
      name: 'Dr Wuyama Guramg',
      specialization: 'Cardiologist',
      imageUrl: 'speaker_Img.jpg'
    },
    {
      id: 5,
      name: 'Dr Shanya suian',
      specialization: 'Orthodontist',
      imageUrl: 'speaker_Img.jpg'
    }
  ];
}
