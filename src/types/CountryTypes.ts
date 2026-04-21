export type Country = {
  code: string;
  name: string;
  capital?: string;
  phone?: string;
  currency?: string;
  emoji?: string;
};

export type CountriesResponse = {
  countries: Country[];
};
