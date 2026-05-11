import { Component } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonAvatar, 
  IonBadge, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonChip, IonLabel 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonAvatar, 
    IonBadge, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonChip, IonLabel
  ],
})
export class Tab3Page {
  constructor() {}
}