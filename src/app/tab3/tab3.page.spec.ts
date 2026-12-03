import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
<<<<<<< HEAD

import { Tab3Page } from './tab3.page';
import { describe, beforeEach, it, expect } from 'vitest';
=======
import { describe, beforeEach, it, expect } from 'vitest';

import { Tab3Page } from './tab3.page';
>>>>>>> f991c2f (Přidání Firebase přihlášení)

describe('Tab3Page', () => {
  let component: Tab3Page;
  let fixture: ComponentFixture<Tab3Page>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Tab3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
