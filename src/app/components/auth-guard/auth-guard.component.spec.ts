import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthGuardComponent } from './auth-guard.component';

describe('AuthGuardComponent', () => {
  let component: AuthGuardComponent;
  let fixture: ComponentFixture<AuthGuardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthGuardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthGuardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
