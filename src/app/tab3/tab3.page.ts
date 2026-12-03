<<<<<<< HEAD
import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';

import { ExploreContainerComponent } from '../explore-container/explore-container.component';
=======
import { Component, inject, signal } from '@angular/core';
import { IonButton, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

import { FirebaseAuthService } from '../services/firebase-auth.service';
>>>>>>> f991c2f (Přidání Firebase přihlášení)

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
<<<<<<< HEAD
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ExploreContainerComponent],
})
export class Tab3Page {
  constructor() {}
=======
  imports: [IonButton, IonContent, IonHeader, IonTitle, IonToolbar],
})
export class Tab3Page {
  readonly auth = inject(FirebaseAuthService);
  readonly signingOut = signal(false);
  readonly logoutError = signal('');

  async logout(): Promise<void> {
    if (this.signingOut()) return;

    this.logoutError.set('');
    this.signingOut.set(true);

    try {
      await this.auth.logout();
    } catch {
      this.logoutError.set('Odhlášení se nezdařilo. Zkuste to znovu.');
    } finally {
      this.signingOut.set(false);
    }
  }
>>>>>>> f991c2f (Přidání Firebase přihlášení)
}
