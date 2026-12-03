import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
<<<<<<< HEAD
=======
import {
  arrayRemove,
  arrayUnion,
  doc,
  getDoc,
  setDoc
} from 'firebase/firestore';

import { firestore } from '../firebase.client';
import { FirebaseAuthService } from './firebase-auth.service';
>>>>>>> f991c2f (Přidání Firebase přihlášení)

@Injectable({
  providedIn: 'root'
})
export class CityService {
  private readonly STORAGE_KEY = 'favorite-cities';

<<<<<<< HEAD
  async getCities(): Promise<string[]> {
=======
  constructor(private readonly auth: FirebaseAuthService) {}

  async getCities(): Promise<string[]> {
    const favoritesRef = this.favoritesRef();
    const snapshot = await getDoc(favoritesRef);

    if (snapshot.exists()) {
      const cities = snapshot.data()['cities'];
      return Array.isArray(cities)
        ? cities.filter((city): city is string => typeof city === 'string')
        : [];
    }

    const localCities = await this.getLegacyCities();

    if (localCities.length > 0) {
      await setDoc(favoritesRef, { cities: localCities });
    }

    return localCities;
  }

  async addCity(city: string): Promise<void> {
    await setDoc(
      this.favoritesRef(),
      { cities: arrayUnion(city) },
      { merge: true }
    );
  }

  async removeCity(city: string): Promise<void> {
    await setDoc(
      this.favoritesRef(),
      { cities: arrayRemove(city) },
      { merge: true }
    );
  }

  async removeCurrentLocation(): Promise<void> {
    await this.removeCity('Aktuální poloha');
  }

  private favoritesRef() {
    const userId = this.auth.userId();

    if (!userId) {
      throw new Error('Pro práci s oblíbenými městy je nutné přihlášení.');
    }

    return doc(firestore, 'users', userId, 'settings', 'favorites');
  }

  private async getLegacyCities(): Promise<string[]> {
>>>>>>> f991c2f (Přidání Firebase přihlášení)
    const { value } = await Preferences.get({
      key: this.STORAGE_KEY
    });

    return value ? JSON.parse(value) : [];
  }
<<<<<<< HEAD

  async addCity(city: string): Promise<void> {
    const cities = await this.getCities();

    if (cities.includes(city)) {
      return;
    }

    cities.push(city);

    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(cities)
    });
  }

  async removeCity(city: string): Promise<void> {
    const cities = (await this.getCities())
      .filter(c => c !== city);

    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(cities)
    });
  }
  async removeCurrentLocation(): Promise<void> {
  const cities = (await this.getCities())
    .filter(city => city !== 'Aktuální poloha');

  await Preferences.set({
    key: this.STORAGE_KEY,
    value: JSON.stringify(cities)
  });
  }
}
=======
}
>>>>>>> f991c2f (Přidání Firebase přihlášení)
