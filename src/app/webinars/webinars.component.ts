import { Component } from '@angular/core';
import { LiveWebinarsComponent } from '../live-webinars/live-webinars.component';
import { UpcomingWebinarsComponent } from '../upcoming-webinars/upcoming-webinars.component';
import { ContinueWatchingComponent } from '../continue-watching/continue-watching.component';
import { CardiologyWebinarsComponent } from '../cardiology-webinars/cardiology-webinars.component';
import { TopSpeakersComponent } from "../top-speakers/top-speakers.component";
import { BrowseByTopicsComponent } from "../browse-by-topics/browse-by-topics.component";
import { WebinarsYouMayLikeComponent } from '../webinars-you-may-like/webinars-you-may-like.component';

@Component({
  selector: 'app-webinars',
  standalone: true,
  imports: [LiveWebinarsComponent, UpcomingWebinarsComponent, ContinueWatchingComponent, CardiologyWebinarsComponent, TopSpeakersComponent, BrowseByTopicsComponent, WebinarsYouMayLikeComponent],
  templateUrl: './webinars.component.html',
  styleUrl: './webinars.component.css'
})
export class WebinarsComponent {
 selectedTab: string = 'forYou';

  selectTab(tab: string) {
    this.selectedTab = tab;
  }
}
