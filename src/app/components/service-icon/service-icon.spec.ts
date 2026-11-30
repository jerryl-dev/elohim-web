import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServiceIcon } from './service-icon';

describe('ServiceIcon', () => {
  let component: ServiceIcon;
  let fixture: ComponentFixture<ServiceIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceIcon],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceIcon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
