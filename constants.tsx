
import { Venue, LocationType } from './types.ts';

export const MARTINI_RED = '#d4222a';
export const MARTINI_GOLD = '#c5a059';

export const VENUES: Venue[] = [
  {
    id: '1',
    name: 'Terrazza Martini Milano',
    city: 'Milan',
    country: 'Italy',
    type: LocationType.PERMANENT,
    description: 'The global flagship atop the Piazza Diaz with panoramic views of the Duomo. A sanctuary of style since 1958.',
    image: 'https://images.unsplash.com/photo-1610016302534-6f676d09b5d8?auto=format&fit=crop&q=80&w=1200',
    coordinates: { lat: 45.4642, lng: 9.1900 }
  },
  {
    id: '2',
    name: 'Casa Martini',
    city: 'Pessione',
    country: 'Italy',
    type: LocationType.BRAND_EXPERIENCE,
    description: 'The historic home where our story began. Experience the heritage, the botanical garden, and the production heart.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1200',
    coordinates: { lat: 44.9814, lng: 7.8544 }
  },
  {
    id: '3',
    name: 'Terrazza Pop-up Warsaw',
    city: 'Warsaw',
    country: 'Poland',
    type: LocationType.POP_UP,
    description: 'Modern urban vibes meets classic Italian refreshment in the heart of Warsaw\'s creative district.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
    coordinates: { lat: 52.2297, lng: 21.0122 }
  },
  {
    id: '4',
    name: 'Open\'er Festival Gdynia',
    city: 'Gdynia',
    country: 'Poland',
    type: LocationType.FESTIVAL,
    description: 'Catch the MARTINI Spritz beat at Poland\'s premier music festival with exclusive VIP terrace access.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200',
    coordinates: { lat: 54.5189, lng: 18.5305 }
  },
  {
    id: '5',
    name: 'Berlin Summer Pop-up',
    city: 'Berlin',
    country: 'Germany',
    type: LocationType.POP_UP,
    description: 'Spree-side aperitivo moments for those long Berlin summer nights in an industrial-chic setting.',
    image: 'https://images.unsplash.com/photo-1560930950-5cc60f4fefd4?auto=format&fit=crop&q=80&w=1200',
    coordinates: { lat: 52.5200, lng: 13.4050 }
  },
  {
    id: '6',
    name: 'Barcelona Rooftop Takeover',
    city: 'Barcelona',
    country: 'Spain',
    type: LocationType.POP_UP,
    description: 'Mediterranean views and sophisticated spritz moments high above the Gothic Quarter.',
    image: 'https://images.unsplash.com/photo-153910309689a-14ad5b593d1d?auto=format&fit=crop&q=80&w=1200',
    coordinates: { lat: 41.3851, lng: 2.1734 }
  }
];

export const RECIPES = [
  {
    name: 'MARTINI Fiero & Tonic',
    ingredients: ['75ml MARTINI Fiero', '75ml Tonic Water', 'Plenty of Ice', 'Orange Wheel'],
    video: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'MARTINI Bianco Spritz',
    ingredients: ['75ml MARTINI Bianco', '75ml Prosecco', 'Splash of Soda', 'Lime Wedge & Mint'],
    video: 'https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?auto=format&fit=crop&q=80&w=400'
  }
];
