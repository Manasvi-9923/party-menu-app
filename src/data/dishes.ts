// src/data/dishes.ts

export type MealType = 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES';
export type VegType = 'VEG' | 'NON_VEG';

export type Category = {
  id: number;
  name: string;
  image: string | null;
  isRecommendedForMealSuggestion: boolean;
};

export type Dish = {
  categoryId: number;
  mealType: MealType;
  type: VegType;
  description: string;
  image: number; // 👈 local require() images only
  category: Category;
  dishType: string;
  forChefit: boolean;
  forParty: boolean;
  nameHi: string;
  nameBn: string;
  id: number;
  name: string;
};

// ------------------ Local Images ------------------
const kadhaiPaneerImg = require('../../assets/tandoorichicken.png'); // rename file if needed
const dalMakhniImg = require('../../assets/dakMakhani.png');
const tandooriImg = require('../../assets/cabage.png');

// ------------------ Category ------------------
const northIndian: Category = {
  id: 1,
  name: 'North Indian',
  image:
    'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png',
  isRecommendedForMealSuggestion: true,
};

// ------------------ Sample Description ------------------
const paneerDesc =
  'Paneer cubes in spicy onion gravy with onions and capsicum cubes.';

// ------------------ Dishes ------------------
export const dishes: Dish[] = Array.from({ length: 30 }).map((_, i) => {
  const id = i + 1;

  const dishImages = [kadhaiPaneerImg, dalMakhniImg, tandooriImg];
  const selectedImage = dishImages[i % dishImages.length]; // cycle images

  return {
    categoryId: 1,
    mealType: 'MAIN COURSE',
    type: 'VEG',
    description: paneerDesc,
    image: selectedImage,
    category: northIndian,
    dishType: 'CURRY',
    forChefit: true,
    forParty: true,
    nameHi: '',
    nameBn: '',
    id,
    name: `Dish ${id}`, // you can rename
  } as Dish;
});

// ------------------ Dishes by Meal ------------------
export const dishesByMeal: Record<MealType, Dish[]> = {
  STARTER: [],
  'MAIN COURSE': dishes,
  DESSERT: [],
  SIDES: [],
};
