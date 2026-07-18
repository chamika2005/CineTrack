export interface CastMember {
  name: string;
  character: string;
  profilePath?: string;
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  posterPath: string;
  backdropPath: string;
  releaseDate: string;
  voteAverage: number;
  voteCount: number;
  runtime?: number;
  genres?: string[];
  cast?: CastMember[];
  tagline?: string;
}

export interface MovieResponse {
  results: Movie[];
  page: number;
  totalPages: number;
}
