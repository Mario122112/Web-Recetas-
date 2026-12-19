type Food = {
  label: string;
  fdcId: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
};

// USDA FoodData Central, SR Legacy (2018), valores por 100 g.
const foods = {
  pasta: { label: 'Pasta seca', fdcId: 168927, kcal: 371, protein: 13.04, carbs: 74.67, fat: 1.51 },
  tomato: { label: 'Tomate en conserva', fdcId: 170138, kcal: 16, protein: 0.79, carbs: 3.47, fat: 0.25 },
  freshTomato: { label: 'Tomate fresco', fdcId: 170457, kcal: 18, protein: 0.88, carbs: 3.89, fat: 0.2 },
  oil: { label: 'Aceite de oliva', fdcId: 171413, kcal: 884, protein: 0, carbs: 0, fat: 100 },
  parmesan: { label: 'Parmesano (referencia para queso curado)', fdcId: 170848, kcal: 392, protein: 35.75, carbs: 3.22, fat: 25 },
  egg: { label: 'Huevo sin cáscara', fdcId: 171287, kcal: 143, protein: 12.56, carbs: 0.72, fat: 9.51 },
  yolk: { label: 'Yema de huevo', fdcId: 172184, kcal: 322, protein: 15.86, carbs: 3.59, fat: 26.54 },
  bacon: { label: 'Panceta curada (aproximación al guanciale)', fdcId: 168277, kcal: 393, protein: 13.66, carbs: 0, fat: 37.13 },
  beef: { label: 'Ternera picada, 15 % de grasa', fdcId: 171796, kcal: 215, protein: 18.59, carbs: 0, fat: 15 },
  bechamel: { label: 'Salsa blanca ligera (aproximación a la bechamel)', fdcId: 174542, kcal: 72, protein: 3.95, carbs: 8.29, fat: 2.56 },
  mozzarella: { label: 'Mozzarella', fdcId: 170845, kcal: 299, protein: 22.17, carbs: 2.4, fat: 22.14 },
  onion: { label: 'Cebolla', fdcId: 170000, kcal: 40, protein: 1.1, carbs: 9.34, fat: 0.1 },
  garlic: { label: 'Ajo', fdcId: 169230, kcal: 149, protein: 6.36, carbs: 33.06, fat: 0.5 },
  basil: { label: 'Albahaca', fdcId: 172232, kcal: 23, protein: 3.15, carbs: 2.65, fat: 0.64 },
  parsley: { label: 'Perejil', fdcId: 170416, kcal: 36, protein: 2.97, carbs: 6.33, fat: 0.79 },
  zucchini: { label: 'Calabacín', fdcId: 169291, kcal: 17, protein: 1.21, carbs: 3.11, fat: 0.32 },
  carrot: { label: 'Zanahoria', fdcId: 170393, kcal: 41, protein: 0.93, carbs: 9.58, fat: 0.24 },
  celery: { label: 'Apio', fdcId: 169988, kcal: 14, protein: 0.69, carbs: 2.97, fat: 0.17 },
  eggplant: { label: 'Berenjena', fdcId: 169228, kcal: 25, protein: 0.98, carbs: 5.88, fat: 0.18 },
  pepper: { label: 'Pimiento rojo', fdcId: 170108, kcal: 26, protein: 0.99, carbs: 6.03, fat: 0.3 },
  ricotta: { label: 'Ricotta', fdcId: 170851, kcal: 150, protein: 7.54, carbs: 7.27, fat: 10.18 },
  mushrooms: { label: 'Champiñones', fdcId: 169251, kcal: 22, protein: 3.09, carbs: 3.26, fat: 0.34 },
  salmon: { label: 'Salmón de cultivo crudo', fdcId: 175167, kcal: 208, protein: 20.42, carbs: 0, fat: 13.42 },
  tuna: { label: 'Atún en agua, escurrido', fdcId: 173709, kcal: 86, protein: 19.44, carbs: 0, fat: 0.96 },
  peas: { label: 'Guisantes congelados', fdcId: 170016, kcal: 77, protein: 5.22, carbs: 13.62, fat: 0.4 },
  asparagus: { label: 'Espárragos', fdcId: 168389, kcal: 20, protein: 2.2, carbs: 3.88, fat: 0.12 },
  blueCheese: { label: 'Queso azul', fdcId: 172175, kcal: 353, protein: 21.4, carbs: 2.34, fat: 28.74 },
  gouda: { label: 'Gouda', fdcId: 171241, kcal: 356, protein: 24.94, carbs: 2.22, fat: 27.44 },
  pesto: { label: 'Pesto preparado refrigerado', fdcId: 171579, kcal: 418, protein: 9.83, carbs: 10.09, fat: 37.6 },
  shrimp: { label: 'Gambas peladas crudas', fdcId: 175179, kcal: 85, protein: 20.1, carbs: 0, fat: 0.51 },
  beans: { label: 'Alubias blancas en conserva', fdcId: 175204, kcal: 114, protein: 7.26, carbs: 21.2, fat: 0.29 },
  spinach: { label: 'Espinacas', fdcId: 168462, kcal: 23, protein: 2.86, carbs: 3.63, fat: 0.39 },
  clams: { label: 'Carne de almeja cruda, sin concha', fdcId: 174214, kcal: 86, protein: 14.67, carbs: 3.57, fat: 0.96 },
  lentils: { label: 'Lentejas cocidas', fdcId: 172421, kcal: 116, protein: 9.02, carbs: 20.13, fat: 0.38 },
  feta: { label: 'Feta', fdcId: 173420, kcal: 265, protein: 14.21, carbs: 3.88, fat: 21.49 },
  squash: { label: 'Calabaza', fdcId: 169295, kcal: 45, protein: 1, carbs: 11.69, fat: 0.1 },
  cucumber: { label: 'Pepino', fdcId: 168409, kcal: 15, protein: 0.65, carbs: 3.63, fat: 0.11 },
  butter: { label: 'Mantequilla', fdcId: 173410, kcal: 717, protein: 0.85, carbs: 0.06, fat: 81.11 },
  milk: { label: 'Leche entera', fdcId: 171265, kcal: 61, protein: 3.15, carbs: 4.8, fat: 3.25 },
  broccoli: { label: 'Brócoli', fdcId: 170379, kcal: 34, protein: 2.82, carbs: 6.64, fat: 0.37 },
  driedTomato: { label: 'Tomates secos en aceite, escurridos', fdcId: 169384, kcal: 213, protein: 5.06, carbs: 23.33, fat: 14.08 },
  almonds: { label: 'Almendras', fdcId: 170567, kcal: 579, protein: 21.15, carbs: 21.55, fat: 49.93 },
  pineNuts: { label: 'Piñones', fdcId: 170591, kcal: 673, protein: 13.69, carbs: 13.08, fat: 68.37 },
  sardines: { label: 'Sardinas en aceite, escurridas', fdcId: 175139, kcal: 208, protein: 24.62, carbs: 0, fat: 11.45 },
  chorizo: { label: 'Chorizo de cerdo crudo (aproximación al chorizo curado o la sobrasada)', fdcId: 173859, kcal: 296, protein: 13.63, carbs: 3.78, fat: 25.1 },
  ham: { label: 'Jamón cocido (aproximación al jamón serrano)', fdcId: 173864, kcal: 164, protein: 16.6, carbs: 3.63, fat: 8.8 },
  artichokes: { label: 'Alcachofas cocidas y escurridas', fdcId: 168386, kcal: 53, protein: 2.89, carbs: 11.95, fat: 0.34 },
  chickpeas: { label: 'Garbanzos en conserva, escurridos', fdcId: 173801, kcal: 138, protein: 7.04, carbs: 22.87, fat: 2.47 },
  chicken: { label: 'Pechuga de pollo cruda', fdcId: 171077, kcal: 120, protein: 22.5, carbs: 0, fat: 2.62 },
  mackerel: { label: 'Caballa en conserva escurrida', fdcId: 175121, kcal: 156, protein: 23.19, carbs: 0, fat: 6.3 },
  cannedPepper: { label: 'Pimiento rojo en conserva', fdcId: 168546, kcal: 18, protein: 0.8, carbs: 3.9, fat: 0.3 },
  honey: { label: 'Miel', fdcId: 169640, kcal: 304, protein: 0.3, carbs: 82.4, fat: 0 },
  olives: { label: 'Aceitunas negras en conserva', fdcId: 169094, kcal: 116, protein: 0.84, carbs: 6.04, fat: 10.9 },
  cream: { label: 'Nata ligera, 19 % grasa', fdcId: 170857, kcal: 195, protein: 2.96, carbs: 3.66, fat: 19.1 },
  flour: { label: 'Harina de trigo', fdcId: 168894, kcal: 364, protein: 10.33, carbs: 76.31, fat: 0.98 },
  capers: { label: 'Alcaparras en conserva', fdcId: 172238, kcal: 23, protein: 2.36, carbs: 4.89, fat: 0.86 },
  lemon: { label: 'Zumo de limón', fdcId: 167747, kcal: 22, protein: 0.35, carbs: 6.9, fat: 0.24 },
  wine: { label: 'Vino blanco, antes de cocinar', fdcId: 174837, kcal: 82, protein: 0.07, carbs: 2.6, fat: 0 },
} satisfies Record<string, Food>;

type FoodKey = keyof typeof foods;
type IngredientEstimate = readonly [food: FoodKey, grams: number];

const ingredients: Record<string, readonly IngredientEstimate[]> = {
  'pasta-con-pollo-champinones-y-tomate': [['pasta', 350], ['chicken', 400], ['mushrooms', 250], ['tomato', 400], ['garlic', 6], ['oil', 18], ['parsley', 10]],
  'espaguetis-a-la-carbonara': [['pasta', 200], ['bacon', 100], ['egg', 100], ['yolk', 17], ['parmesan', 50]],
  'pasta-al-pomodoro': [['pasta', 400], ['tomato', 700], ['garlic', 6], ['basil', 20], ['oil', 20], ['parmesan', 40]],
  'penne-allarrabbiata': [['pasta', 350], ['tomato', 400], ['garlic', 6], ['parsley', 10], ['oil', 20]],
  'bucatini-allamatriciana': [['pasta', 400], ['bacon', 150], ['tomato', 400], ['parmesan', 60]],
  'pesto-genoves-casero': [['pasta', 350], ['basil', 50], ['pineNuts', 30], ['parmesan', 50], ['garlic', 3], ['oil', 91]],
  'lasana-a-la-bolonesa': [['pasta', 240], ['beef', 500], ['tomato', 700], ['bechamel', 500], ['mozzarella', 100], ['parmesan', 50], ['oil', 10]],
  'macarrones-con-tomate-y-queso': [['pasta', 350], ['tomato', 500], ['onion', 100], ['mozzarella', 100], ['oil', 20]],
  'ragu-bolonesa-tradicional': [['pasta', 500], ['beef', 400], ['carrot', 80], ['celery', 40], ['onion', 150], ['tomato', 400], ['milk', 103], ['oil', 20], ['parmesan', 30]],
  'espaguetis-alla-puttanesca': [['pasta', 350], ['tomato', 400], ['olives', 80], ['capers', 9], ['garlic', 6], ['oil', 20]],
  'cacio-e-pepe': [['pasta', 200], ['parmesan', 100]],
  'fettuccine-alfredo': [['pasta', 250], ['butter', 70], ['parmesan', 100]],
  'lasana-de-verduras-asadas': [['pasta', 240], ['zucchini', 200], ['eggplant', 300], ['pepper', 150], ['tomato', 500], ['bechamel', 400], ['mozzarella', 120], ['oil', 20]],
  'pasta-al-limon-y-ricotta': [['pasta', 220], ['ricotta', 150], ['parmesan', 30], ['lemon', 20], ['oil', 10]],
  'pasta-cremosa-de-champinones': [['pasta', 350], ['mushrooms', 300], ['garlic', 6], ['cream', 150], ['parmesan', 40], ['oil', 20]],
  'pasta-con-salmon-y-limon': [['pasta', 220], ['salmon', 200], ['cream', 150], ['lemon', 20], ['oil', 10]],
  'pasta-con-atun-y-tomate': [['pasta', 350], ['tuna', 160], ['tomato', 400], ['onion', 100], ['olives', 50], ['oil', 20]],
  'pasta-primavera': [['pasta', 350], ['zucchini', 200], ['peas', 150], ['asparagus', 200], ['parmesan', 40], ['oil', 20]],
  'pasta-a-los-cuatro-quesos': [['pasta', 350], ['blueCheese', 60], ['gouda', 60], ['parmesan', 40], ['mozzarella', 40], ['milk', 154]],
  'pasta-con-berenjena-y-tomate': [['pasta', 350], ['eggplant', 400], ['tomato', 500], ['garlic', 3], ['parmesan', 40], ['oil', 20]],
  'pasta-con-pollo-y-pesto': [['pasta', 350], ['chicken', 300], ['pesto', 120], ['freshTomato', 100], ['parmesan', 30], ['oil', 10]],
  'linguine-con-gambas-y-ajo': [['pasta', 220], ['shrimp', 250], ['garlic', 9], ['parsley', 10], ['oil', 20]],
  'pasta-con-calabacin-y-parmesano': [['pasta', 220], ['zucchini', 400], ['garlic', 3], ['parmesan', 50], ['oil', 20]],
  'pasta-al-horno-con-mozzarella': [['pasta', 400], ['tomato', 500], ['mozzarella', 250], ['onion', 150], ['parmesan', 30], ['oil', 20]],
  'minestrone-con-pasta': [['pasta', 120], ['carrot', 80], ['celery', 40], ['zucchini', 200], ['beans', 200], ['tomato', 400], ['parmesan', 30], ['oil', 20]],
  'macarrones-con-chorizo': [['pasta', 350], ['chorizo', 150], ['tomato', 500], ['onion', 100], ['mozzarella', 40], ['oil', 10]],
  'pasta-con-espinacas-y-ricotta': [['pasta', 350], ['spinach', 200], ['ricotta', 200], ['garlic', 3], ['parmesan', 40]],
  'carbonara-vegetariana-de-calabacin': [['pasta', 220], ['zucchini', 200], ['egg', 100], ['yolk', 17], ['parmesan', 50], ['oil', 10]],
  'linguine-alle-vongole': [['pasta', 350], ['clams', 200], ['garlic', 6], ['parsley', 10], ['oil', 20], ['wine', 100]],
  'bolonesa-de-lentejas': [['pasta', 350], ['lentils', 250], ['carrot', 80], ['celery', 40], ['onion', 150], ['tomato', 400], ['oil', 20]],
  'pasta-con-tomates-cherry-y-feta': [['pasta', 350], ['freshTomato', 400], ['feta', 180], ['garlic', 6], ['oil', 20]],
  'pasta-con-crema-de-calabaza': [['pasta', 350], ['squash', 500], ['garlic', 3], ['parmesan', 40], ['oil', 20]],
  'ensalada-de-pasta-mediterranea': [['pasta', 300], ['freshTomato', 200], ['cucumber', 150], ['olives', 100], ['feta', 150], ['lemon', 20], ['oil', 20]],
  'pasta-gratinada-con-bechamel': [['pasta', 400], ['butter', 40], ['flour', 40], ['milk', 618], ['mozzarella', 150]],
  'orecchiette-con-brocoli-y-ajo': [['pasta', 350], ['broccoli', 300], ['garlic', 6], ['parmesan', 40], ['oil', 20]],
  'pasta-con-salsa-rosa-de-tomate': [['pasta', 350], ['tomato', 400], ['cream', 120], ['onion', 50], ['parmesan', 40], ['oil', 20]],
  'pasta-al-pesto-rosso': [['pasta', 350], ['driedTomato', 100], ['almonds', 30], ['parmesan', 30], ['basil', 10], ['oil', 20]],
  'espaguetis-aglio-e-olio': [['pasta', 350], ['garlic', 12], ['oil', 55], ['parsley', 10]],
  'pasta-con-sardinas-y-limon': [['pasta', 350], ['sardines', 180], ['garlic', 6], ['lemon', 20], ['parsley', 10], ['oil', 20]],
  'lasana-de-atun-y-tomate': [['pasta', 180], ['tuna', 240], ['tomato', 500], ['onion', 150], ['bechamel', 500], ['mozzarella', 100], ['oil', 20]],
  'macarrones-con-sobrasada-y-miel': [['pasta', 350], ['chorizo', 100], ['cream', 150], ['honey', 7]],
  'pasta-con-alcachofas-y-jamon': [['pasta', 350], ['artichokes', 400], ['ham', 100], ['garlic', 6], ['oil', 20], ['parsley', 10]],
  'pasta-e-ceci': [['pasta', 200], ['chickpeas', 400], ['onion', 100], ['garlic', 3], ['tomato', 200], ['oil', 20]],
  'canelones-de-pollo-y-verduras': [['pasta', 150], ['chicken', 400], ['onion', 100], ['carrot', 80], ['zucchini', 150], ['bechamel', 500], ['mozzarella', 100], ['oil', 20]],
  'ensalada-de-pasta-garbanzos-y-verduras': [['pasta', 300], ['chickpeas', 400], ['freshTomato', 200], ['cucumber', 150], ['lemon', 20], ['oil', 20], ['parsley', 10]],
  'pasta-con-guisantes-y-limon': [['pasta', 350], ['peas', 300], ['onion', 100], ['lemon', 20], ['parmesan', 50], ['oil', 20]],
  'pasta-con-pimientos-asados-y-almendras': [['pasta', 350], ['cannedPepper', 300], ['almonds', 40], ['garlic', 3], ['oil', 20], ['parsley', 10]],
  'pasta-con-caballa-y-tomate': [['pasta', 350], ['mackerel', 180], ['tomato', 400], ['onion', 100], ['garlic', 3], ['oil', 20], ['parsley', 10]],
  'espaguetis-con-champinones-y-tomate': [['pasta', 350], ['mushrooms', 300], ['freshTomato', 400], ['garlic', 6], ['oil', 18], ['parsley', 10]],
  'pasta-con-brocoli-y-garbanzos': [['pasta', 350], ['broccoli', 400], ['chickpeas', 400], ['garlic', 6], ['oil', 18], ['parsley', 10]],
};

export function getNutritionEstimate(slug: string, servings: number) {
  const amounts = ingredients[slug];
  if (!amounts || servings <= 0) {
    throw new Error(`No hay datos nutricionales válidos para ${slug}`);
  }
  const totals = amounts.reduce(
    (sum, [key, grams]) => {
      const food = foods[key];
      return {
        kcal: sum.kcal + food.kcal * grams / 100,
        protein: sum.protein + food.protein * grams / 100,
        carbs: sum.carbs + food.carbs * grams / 100,
        fat: sum.fat + food.fat * grams / 100,
      };
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0 },
  );
  return {
    kcal: Math.round(totals.kcal / servings / 10) * 10,
    protein: Math.round(totals.protein / servings),
    carbs: Math.round(totals.carbs / servings),
    fat: Math.round(totals.fat / servings),
    ingredients: amounts.map(([key, grams]) => ({ ...foods[key], grams })),
  };
}
