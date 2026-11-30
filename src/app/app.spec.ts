import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { RECIPES } from './data/recipes';
import { HomePage } from './pages/home/home';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the site brand', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-name')?.textContent).toContain('macarrones');
  });

  it('shows the total recipe count even when the list is filtered', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const search = compiled.querySelector('input[type="search"]') as HTMLInputElement;

    expect(compiled.querySelector('.hero-note')?.textContent).toContain(`${RECIPES.length} recetas`);
    search.value = 'carbonara';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(compiled.querySelector('.hero-note')?.textContent).toContain(`${RECIPES.length} recetas`);
    expect(compiled.querySelectorAll('.recipe-card').length).toBeLessThan(RECIPES.length);
  });
});
