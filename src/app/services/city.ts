import { Injectable, inject } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { doc, runTransaction } from 'firebase/firestore';

import { firestore } from '../firebase.client';

import { FirebaseAuthService } from './firebase-auth.service';

@Injectable({ providedIn: 'root' })
export class CityService {
  private readonly storageKey = 'favorite-cities';
  private readonly auth = inject(FirebaseAuthService);

  async getCities(): Promise<string[]> {
    const favoritesRef = this.favoritesRef();
    const localCities = await this.getLegacyCities();

    return runTransaction(firestore, async (transaction) => {
      const snapshot = await transaction.get(favoritesRef);
      const storedCities = snapshot.exists()
        ? this.readCities(snapshot.data()['cities'])
        : localCities;
      const cities = this.uniqueCities(storedCities);

      if (!snapshot.exists() && cities.length > 0) {
        transaction.set(favoritesRef, { cities });
      } else if (snapshot.exists() && !this.sameCities(storedCities, cities)) {
        transaction.set(favoritesRef, { cities }, { merge: true });
      }

      return cities;
    });
  }

  async addCity(city: string): Promise<void> {
    const favoritesRef = this.favoritesRef();
    const formattedCity = this.formatCityName(city);
    const cityKey = this.cityKey(formattedCity);

    if (!cityKey) return;

    await runTransaction(firestore, async (transaction) => {
      const snapshot = await transaction.get(favoritesRef);
      const storedCities = snapshot.exists()
        ? this.readCities(snapshot.data()['cities'])
        : [];
      const cities = this.uniqueCities(storedCities);

      const existingCityIndex = cities.findIndex(
        (savedCity) => this.cityKey(savedCity) === cityKey
      );

      if (existingCityIndex === -1) {
        cities.push(formattedCity);
      } else if (cities[existingCityIndex] !== formattedCity) {
        cities[existingCityIndex] = formattedCity;
      }

      if (!snapshot.exists() || !this.sameCities(storedCities, cities)) {
        transaction.set(favoritesRef, { cities }, { merge: true });
      }
    });
  }

  async removeCity(city: string): Promise<void> {
    const favoritesRef = this.favoritesRef();
    const cityKey = this.cityKey(city);

    if (!cityKey) return;

    await runTransaction(firestore, async (transaction) => {
      const snapshot = await transaction.get(favoritesRef);
      if (!snapshot.exists()) return;

      const storedCities = this.readCities(snapshot.data()['cities']);
      const cities = this.uniqueCities(
        storedCities.filter((savedCity) => this.cityKey(savedCity) !== cityKey)
      );

      if (!this.sameCities(storedCities, cities)) {
        transaction.set(favoritesRef, { cities }, { merge: true });
      }
    });
  }

  async removeCurrentLocation(): Promise<void> {
    await this.removeCity('Aktuální poloha');
  }

  private favoritesRef() {
    const userId = this.auth.userId();
    if (!userId) throw new Error('Pro práci s oblíbenými městy je nutné přihlášení.');
    return doc(firestore, 'users', userId, 'settings', 'favorites');
  }

  private async getLegacyCities(): Promise<string[]> {
    const { value } = await Preferences.get({ key: this.storageKey });
    return value ? this.readCities(JSON.parse(value)) : [];
  }

  private readCities(value: unknown): string[] {
    return Array.isArray(value)
      ? value.filter((city): city is string => typeof city === 'string')
      : [];
  }

  private uniqueCities(cities: string[]): string[] {
    const uniqueCities = new Map<string, string>();

    cities.forEach((city) => {
      const formattedCity = this.formatCityName(city);
      const key = this.cityKey(formattedCity);

      if (key) {
        const savedCity = uniqueCities.get(key);

        if (!savedCity || this.diacriticScore(formattedCity) > this.diacriticScore(savedCity)) {
          uniqueCities.set(key, formattedCity);
        }
      }
    });

    return [...uniqueCities.values()];
  }

  private cityKey(city: string): string {
    return city
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('cs-CZ');
  }

  private formatCityName(city: string): string {
    const trimmedCity = city.trim();
    return trimmedCity
      ? trimmedCity[0].toLocaleUpperCase('cs-CZ') + trimmedCity.slice(1)
      : '';
  }

  private sameCities(first: string[], second: string[]): boolean {
    return first.length === second.length && first.every((city, index) => city === second[index]);
  }

  private diacriticScore(city: string): number {
    return [...city.normalize('NFD')]
      .filter((character) => /[\u0300-\u036f]/.test(character))
      .length;
  }
}
