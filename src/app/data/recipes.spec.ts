import { RECIPE_EDITORIAL } from './recipe-editorial';
import { RECIPE_GUIDES } from './recipe-guides';
import { RECIPE_NUTRITION } from './recipe-nutrition';
import { getNutritionEstimate } from './recipe-nutrition-estimates';
import { RECIPES, recipeImageCreator, recipeImageSrcSet } from './recipes';

describe('recipe collection', () => {
  it('contains all 50 complete recipes with unique slugs, titles, descriptions, and photos', () => {
    expect(RECIPES).toHaveLength(50);
    expect(new Set(RECIPES.map(({ slug }) => slug)).size).toBe(RECIPES.length);
    expect(new Set(RECIPES.map(({ title }) => title)).size).toBe(RECIPES.length);
    expect(new Set(RECIPES.map(({ description }) => description)).size).toBe(RECIPES.length);
    expect(new Set(RECIPES.map(({ image }) => image)).size).toBe(RECIPES.length);
    expect(RECIPES.every((recipe) =>
      recipe.title.trim().length > 0
      && recipe.description.trim().length > 0
      && recipe.imageAlt.trim().length > 0
      && recipe.time > 0
      && recipe.servings > 0
      && recipe.ingredients.length >= 4
      && recipe.steps.length >= 5
      && recipe.steps.every((step) => step.split(/\s+/).length >= 12)
      && recipe.image.startsWith('https://images.pexels.com/photos/'),
    )).toBe(true);
  });

  it('preserves existing dates and assigns publication dates and origin to the new recipes', () => {
    const newSlugs = [
      'espaguetis-aglio-e-olio', 'pasta-con-sardinas-y-limon', 'lasana-de-atun-y-tomate',
      'macarrones-con-sobrasada-y-miel', 'pasta-con-alcachofas-y-jamon', 'pasta-e-ceci',
      'canelones-de-pollo-y-verduras', 'ensalada-de-pasta-garbanzos-y-verduras',
    ];
    expect(RECIPES.filter(({ slug }) => newSlugs.includes(slug))).toHaveLength(newSlugs.length);
    const latestSlugs = [
      'pasta-con-guisantes-y-limon', 'pasta-con-pimientos-asados-y-almendras', 'pasta-con-caballa-y-tomate',
    ];
    expect(RECIPES.filter(({ slug }) => latestSlugs.includes(slug))).toHaveLength(latestSlugs.length);
    const decemberSlugs = ['espaguetis-con-champinones-y-tomate', 'pasta-con-brocoli-y-garbanzos', 'pasta-con-pollo-champinones-y-tomate'];
    expect(RECIPES.filter(({ slug }) => decemberSlugs.includes(slug))).toHaveLength(decemberSlugs.length);
    expect(RECIPES.every(({ slug, datePublished, dateModified, cuisine }) => {
      const expectedDate = decemberSlugs.includes(slug) ? '2026-12-19' : latestSlugs.includes(slug) ? '2026-12-04' : newSlugs.includes(slug) ? '2026-11-30' : '2026-11-10';
      return datePublished === expectedDate && dateModified === (decemberSlugs.includes(slug) ? '2026-12-19' : '2026-12-04') && Boolean(cuisine);
    })).toBe(true);
    expect(RECIPES.find(({ slug }) => slug === 'macarrones-con-chorizo')?.cuisine).toBe('Española');
    expect(RECIPES.filter(({ slug }) => slug !== 'macarrones-con-chorizo' && !newSlugs.includes(slug) && !latestSlugs.includes(slug) && !decemberSlugs.includes(slug))
      .every(({ cuisine }) => cuisine === 'Italiana')).toBe(true);
    for (const recipe of RECIPES.filter(({ slug }) => newSlugs.includes(slug) || latestSlugs.includes(slug) || decemberSlugs.includes(slug))) {
      expect(recipe.imageIllustrative).toBe(true);
      expect(recipeImageCreator(recipe.image).url).toMatch(/^https:\/\/www\.pexels\.com\/@/);
    }
  });

  it('provides specific nutrition notes for every recipe', () => {
    expect(Object.keys(RECIPE_NUTRITION).sort()).toEqual(RECIPES.map(({ slug }) => slug).sort());
    expect(RECIPES.every(({ slug }) => RECIPE_NUTRITION[slug].trim().length > 0)).toBe(true);
    expect(new Set(Object.values(RECIPE_NUTRITION)).size).toBe(RECIPES.length);
  });

  it('calculates nutrition from documented ingredients for every recipe', () => {
    for (const recipe of RECIPES) {
      const estimate = getNutritionEstimate(recipe.slug, recipe.servings);
      expect(estimate.kcal).toBeGreaterThan(0);
      expect(estimate.protein).toBeGreaterThan(0);
      expect(estimate.carbs).toBeGreaterThan(0);
      expect(estimate.fat).toBeGreaterThan(0);
      expect(estimate.ingredients.length).toBeGreaterThan(1);
      expect(estimate.ingredients.every(({ grams, fdcId }) => grams > 0 && fdcId > 0)).toBe(true);
    }
    const carbonara = getNutritionEstimate('espaguetis-a-la-carbonara', 2);
    expect(carbonara.kcal).toBe(760);
    expect(carbonara.protein).toBe(36);
    expect(getNutritionEstimate('espaguetis-a-la-carbonara', 4).kcal).toBe(380);
    expect(() => getNutritionEstimate('no-existe', 2)).toThrow();
    expect(() => getNutritionEstimate('espaguetis-a-la-carbonara', 0)).toThrow();
  });

  it('provides original, recipe-specific editorial guidance for every recipe', () => {
    expect(Object.keys(RECIPE_EDITORIAL).sort()).toEqual(RECIPES.map(({ slug }) => slug).sort());
    expect(new Set(Object.values(RECIPE_EDITORIAL).map(({ introduction }) => introduction)).size).toBe(RECIPES.length);
    expect(RECIPES.every(({ slug }) => {
      const editorial = RECIPE_EDITORIAL[slug];
      return editorial
        && editorial.introduction.split(/\s+/).length >= 35
        && editorial.technique.split(/\s+/).length >= 25
        && editorial.variations.split(/\s+/).length >= 25;
    })).toBe(true);
  });

  it('provides complete, recipe-specific practical guidance for all recipes', () => {
    expect(Object.keys(RECIPE_GUIDES).sort()).toEqual(RECIPES.map(({ slug }) => slug).sort());
    expect(RECIPES.every(({ slug }) => {
      const guide = RECIPE_GUIDES[slug];
      return guide
        && guide.ingredientNotes.trim().length > 0
        && guide.prep.trim().length > 0
        && guide.tips.length >= 5
        && guide.troubleshooting.length >= 4
        && guide.storage.trim().length > 0
        && guide.faqs.length >= 5
        && guide.faqs.every(({ question, answer }) => question.trim() && answer.trim());
    })).toBe(true);

    const answers = RECIPES.flatMap(({ slug }) => RECIPE_GUIDES[slug].faqs.map(({ answer }) => answer));
    expect(new Set(answers).size).toBe(answers.length);
    const questions = RECIPES.flatMap(({ slug }) => RECIPE_GUIDES[slug].faqs.map(({ question }) => question));
    expect(new Set(questions).size).toBe(questions.length);
    const tips = RECIPES.flatMap(({ slug }) => RECIPE_GUIDES[slug].tips);
    expect(new Set(tips).size).toBe(tips.length);
  });

  it('provides responsive image candidates at the expected widths', () => {
    const srcSet = recipeImageSrcSet(RECIPES[0].image);

    expect(srcSet.split(', ').map((candidate) => candidate.split(' ').at(-1))).toEqual([
      '240w',
      '360w',
      '480w',
      '800w',
      '1200w',
    ]);
    expect(srcSet).toContain('w=240');
    expect(srcSet).toContain('w=360');
    expect(srcSet).toContain('w=480');
    expect(srcSet).toContain('w=800');
    expect(srcSet).toContain('w=1200');
  });
});
