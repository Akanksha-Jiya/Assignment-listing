import { Component } from '@angular/core';
import { Topic } from '../models/topic.model';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-browse-by-topics',
  imports:[NgFor],
  templateUrl: './browse-by-topics.component.html',
  styleUrls: ['./browse-by-topics.component.css']
})
export class BrowseByTopicsComponent {
  topics: Topic[] = [
    { id: 1, name: 'Cardiologist', count: 4 },
    { id: 2, name: 'Emergency', count: 2 },
    { id: 3, name: 'General Medicine', count: 9 },
    { id: 4, name: 'General Medicine', count: 4 },
    { id: 5, name: 'Emergency Medicine', count: 8 },
    { id: 6, name: 'General Medicine', count: 4 },
    { id: 7, name: 'Emergency Medicine', count: 8 },
    { id: 8, name: 'Cardiologist', count: 4 },
    { id: 9, name: 'General Medicine', count: 9 },
    { id: 10, name: 'General Medicine', count: 4 },
    { id: 11, name: 'Emergency', count: 2 },
    { id: 12, name: 'Cardiologist', count: 4 },
    { id: 13, name: 'Emergency Medicine', count: 8 }
  ];
}
