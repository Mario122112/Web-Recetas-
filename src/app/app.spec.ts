import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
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

  it('filters the new recipes by their applicable categories and search terms', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const selectCategory = (name: string) => {
      const button = Array.from(compiled.querySelectorAll('.category-chip'))
        .find((element) => element.textContent?.trim() === name) as HTMLButtonElement;
      button.click();
      fixture.detectChanges();
    };
    const recipeCard = (slug: string) =>
      compiled.querySelector(`.recipe-card a[href="/receta/${slug}"]`)?.closest('.recipe-card');
    const peas = 'pasta-con-guisantes-y-limon';
    const peppers = 'pasta-con-pimientos-asados-y-almendras';
    const mackerel = 'pasta-con-caballa-y-tomate';

    selectCategory('Vegetarianas');
    expect(recipeCard(peas)).toBeTruthy();
    expect(recipeCard(peppers)).toBeTruthy();
    expect(recipeCard(mackerel)).toBeFalsy();

    selectCategory('Con tomate');
    expect(recipeCard(mackerel)?.querySelector('.recipe-category')?.textContent).toContain('Con tomate');
    expect(recipeCard(peas)).toBeFalsy();
    expect(recipeCard(peppers)).toBeFalsy();

    selectCategory('Cremosas');
    expect(recipeCard(peppers)?.querySelector('.recipe-category')?.textContent).toContain('Cremosas');
    expect(recipeCard(mackerel)).toBeFalsy();

    selectCategory('Marineras');
    expect(recipeCard(mackerel)).toBeTruthy();
    const search = compiled.querySelector('input[type="search"]') as HTMLInputElement;
    search.value = 'tomate';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(recipeCard(mackerel)).toBeTruthy();
    expect(recipeCard(peppers)).toBeFalsy();

    selectCategory('Al horno');
    expect(recipeCard(mackerel)).toBeFalsy();
  });

  it('finds the latest recipes by category and renders their complete details', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const tomatoButton = Array.from(compiled.querySelectorAll('.category-chip'))
      .find((button) => button.textContent?.trim() === 'Con tomate') as HTMLButtonElement;
    tomatoButton.click();
    fixture.detectChanges();
    expect(compiled.querySelector('a[href="/receta/espaguetis-con-champinones-y-tomate"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/receta/pasta-con-pollo-champinones-y-tomate"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/receta/pasta-con-brocoli-y-garbanzos"]')).toBeFalsy();

    const search = compiled.querySelector('input[type="search"]') as HTMLInputElement;
    search.value = 'champiñones';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(compiled.querySelector('a[href="/receta/espaguetis-con-champinones-y-tomate"]')).toBeTruthy();

    const harness = await RouterTestingHarness.create();
    for (const [slug, ingredient] of [
      ['espaguetis-con-champinones-y-tomate', 'champiñones'],
      ['pasta-con-brocoli-y-garbanzos', 'garbanzos'],
      ['pasta-con-pollo-champinones-y-tomate', 'pollo'],
    ]) {
      await harness.navigateByUrl(`/receta/${slug}`);
      const page = harness.routeNativeElement!;
      expect(page.querySelector('#ingredientes')?.textContent?.toLowerCase()).toContain(ingredient);
      expect(page.querySelectorAll('#preparacion .step-list li')).toHaveLength(5);
      expect(page.querySelector('#nutricion')?.textContent).toContain('kcal');
      expect(page.querySelector('#consejos')).toBeTruthy();
      expect(page.querySelector('#preguntas')).toBeTruthy();
    }
  });

  it('shows every recipe in the full list and all tomato recipes in the tomato filter', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const visibleSlugs = () => Array.from(compiled.querySelectorAll('.recipe-card .recipe-image-link'))
      .map((link) => link.getAttribute('href')?.split('/').pop());

    expect(visibleSlugs().sort()).toEqual(RECIPES.map(({ slug }) => slug).sort());

    const tomatoButton = Array.from(compiled.querySelectorAll('.category-chip'))
      .find((button) => button.textContent?.trim() === 'Con tomate') as HTMLButtonElement;
    tomatoButton.click();
    fixture.detectChanges();

    const tomatoSlugs = RECIPES.filter(({ ingredients }) =>
      ingredients.some((ingredient) => /\btomates?\b/i.test(ingredient)),
    ).map(({ slug }) => slug);
    expect(visibleSlugs().sort()).toEqual(tomatoSlugs.sort());
    expect(new Set(visibleSlugs()).size).toBe(visibleSlugs().length);
  });

  it('includes existing recipes in their overlapping filters without including meat in vegetarian results', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const selectCategory = (name: string) => {
      const button = Array.from(compiled.querySelectorAll('.category-chip'))
        .find((element) => element.textContent?.trim() === name) as HTMLButtonElement;
      button.click();
      fixture.detectChanges();
    };
    const visible = (slug: string) => Boolean(compiled.querySelector(`.recipe-card a[href="/receta/${slug}"]`));

    selectCategory('Cremosas');
    expect(visible('espaguetis-a-la-carbonara')).toBe(true);
    expect(visible('pasta-con-crema-de-calabaza')).toBe(true);
    expect(visible('pasta-con-salmon-y-limon')).toBe(true);
    expect(visible('bolonesa-de-lentejas')).toBe(false);

    selectCategory('Marineras');
    expect(visible('pasta-con-atun-y-tomate')).toBe(true);
    expect(visible('lasana-de-atun-y-tomate')).toBe(true);
    expect(visible('pasta-con-caballa-y-tomate')).toBe(true);
    expect(visible('pasta-con-pollo-y-pesto')).toBe(false);

    selectCategory('Vegetarianas');
    expect(visible('lasana-de-verduras-asadas')).toBe(true);
    expect(visible('pasta-con-salsa-rosa-de-tomate')).toBe(true);
    expect(visible('pasta-con-atun-y-tomate')).toBe(false);
    expect(visible('espaguetis-a-la-carbonara')).toBe(false);
    expect(compiled.textContent).toContain('cuajo animal');
  });

  it('updates nutrition information when navigating between recipes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/receta/espaguetis-a-la-carbonara');
    expect(harness.routeNativeElement?.querySelector('#nutricion')?.textContent).toContain('guanciale');
    expect(harness.routeNativeElement?.querySelector('#nutricion')?.textContent).toContain('760 kcal');
    expect(harness.routeNativeElement?.querySelector('#nutricion details')?.textContent).toContain('Pasta seca');
    expect(harness.routeNativeElement?.querySelector('a[href$="#nutricion"]')).toBeTruthy();

    await harness.navigateByUrl('/receta/pasta-con-caballa-y-tomate');
    expect(harness.routeNativeElement?.querySelector('#nutricion')?.textContent).toContain('caballa');
    expect(harness.routeNativeElement?.querySelector('#nutricion details')?.textContent).toContain('Caballa en conserva');
    expect(harness.routeNativeElement?.querySelector('#nutricion')?.textContent).not.toContain('guanciale');
  });

  it('uses the requested email on contact, privacy and legal pages', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/contacto');
    const link = harness.routeNativeElement?.querySelector<HTMLAnchorElement>('a[href*="mail.google.com"]');
    expect(new URL(link!.href).searchParams.get('to')).toBe('cuentaclaracalc@gmail.com');

    for (const path of ['/privacidad', '/aviso-legal']) {
      await harness.navigateByUrl(path);
      expect(harness.routeNativeElement?.textContent).toContain('cuentaclaracalc@gmail.com');
    }
  });

  it('uses the non-www canonical URL for recipes and information pages', async () => {
    const harness = await RouterTestingHarness.create();
    for (const path of ['/receta/pasta-al-pesto-rosso', '/privacidad']) {
      await harness.navigateByUrl(path);
      const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      expect(canonical?.href).toBe(`https://macarronescontomatico.es${path}`);
      expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(canonical?.href);
    }
  });

  it('does not expose a personal author in recipe content or structured data', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/receta/pasta-al-pesto-rosso');
    expect(harness.routeNativeElement?.querySelector('.recipe-byline')).toBeNull();
    const schema = JSON.parse(document.getElementById('recipe-jsonld')!.textContent!);
    expect(schema['@graph'][0].author).toBeUndefined();
  });
});
