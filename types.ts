
export enum LocationType {
  PERMANENT = 'PERMANENT',
  BRAND_EXPERIENCE = 'BRAND_EXPERIENCE',
  FESTIVAL = 'FESTIVAL',
  POP_UP = 'POP_UP'
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  country: string;
  type: LocationType;
  description: string;
  image: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface GroundingChunk {
  maps?: {
    uri: string;
    title: string;
  };
}
