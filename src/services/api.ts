import { Movie } from '../types/movie';
import { MOCK_MOVIES } from './mockData';

// If you have a TMDB API key, insert it here to fetch real live data!
// Get a free key at: https://www.themoviedb.org/documentation/api
const TMDB_API_KEY = '';
const BASE_URL = 'https://api.themoviedb.org/3';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const MovieAPI = {
  /**
   * Fetches trending/popular movies.
   */
  getTrendingMovies: async (): Promise<Movie[]> => {
    if (TMDB_API_KEY) {
      try {
        const response = await fetch(
          `${BASE_URL}/trending/movie/day?api_key=${TMDB_API_KEY}`
        );
        const data = await response.json();
        return data.results.map((m: any) => transformTMDBMovie(m));
      } catch (error) {
        console.error('Error fetching from TMDB, falling back to mock:', error);
      }
    }
    
    // Fallback to mock data with artificial network latency
    await sleep(600);
    return MOCK_MOVIES;
  },

  /**
   * Fetches popular movies.
   */
  getPopularMovies: async (): Promise<Movie[]> => {
    if (TMDB_API_KEY) {
      try {
        const response = await fetch(
          `${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`
        );
        const data = await response.json();
        return data.results.map((m: any) => transformTMDBMovie(m));
      } catch (error) {
        console.error('Error fetching from TMDB, falling back to mock:', error);
      }
    }

    await sleep(800);
    // Shuffle slightly to differentiate between categories
    return [...MOCK_MOVIES].reverse();
  },

  /**
   * Fetches details of a specific movie.
   */
  getMovieDetails: async (id: number): Promise<Movie> => {
    if (TMDB_API_KEY) {
      try {
        // Fetch movie details and cast credits in parallel
        const [detailsRes, creditsRes] = await Promise.all([
          fetch(`${BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}`),
          fetch(`${BASE_URL}/movie/${id}/credits?api_key=${TMDB_API_KEY}`)
        ]);
        
        const details = await detailsRes.json();
        const credits = await creditsRes.json();
        
        const genres = details.genres ? details.genres.map((g: any) => g.name) : [];
        const cast = credits.cast ? credits.cast.slice(0, 5).map((c: any) => ({
          name: c.name,
          character: c.character,
          profilePath: c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : undefined
        })) : [];

        return {
          ...transformTMDBMovie(details),
          runtime: details.runtime,
          genres,
          cast,
          tagline: details.tagline
        };
      } catch (error) {
        console.error('Error fetching details from TMDB, falling back to mock:', error);
      }
    }

    await sleep(400);
    const movie = MOCK_MOVIES.find((m) => m.id === id);
    if (!movie) {
      throw new Error(`Movie with ID ${id} not found.`);
    }
    return movie;
  },

  /**
   * Searches for movies by title query.
   */
  searchMovies: async (query: string): Promise<Movie[]> => {
    if (!query || query.trim() === '') {
      return [];
    }

    if (TMDB_API_KEY) {
      try {
        const response = await fetch(
          `${BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
        );
        const data = await response.json();
        return data.results.map((m: any) => transformTMDBMovie(m));
      } catch (error) {
        console.error('Error searching TMDB, falling back to mock:', error);
      }
    }

    await sleep(500);
    const lowerQuery = query.toLowerCase();
    return MOCK_MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(lowerQuery) ||
        m.overview.toLowerCase().includes(lowerQuery)
    );
  }
};

/**
 * Transforms the TMDB API shape to matches our local Movie schema.
 */
function transformTMDBMovie(tmdbMovie: any): Movie {
  return {
    id: tmdbMovie.id,
    title: tmdbMovie.title,
    overview: tmdbMovie.overview,
    posterPath: tmdbMovie.poster_path 
      ? `https://image.tmdb.org/t/p/w500${tmdbMovie.poster_path}`
      : 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&auto=format&fit=crop&q=80', // placeholder
    backdropPath: tmdbMovie.backdrop_path
      ? `https://image.tmdb.org/t/p/w1280${tmdbMovie.backdrop_path}`
      : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&auto=format&fit=crop&q=80',
    releaseDate: tmdbMovie.release_date || '',
    voteAverage: Number((tmdbMovie.vote_average || 0).toFixed(1)),
    voteCount: tmdbMovie.vote_count || 0
  };
}
