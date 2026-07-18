import { useState, useEffect, useCallback } from 'react';
import { Movie } from '../types/movie';
import { MovieAPI } from '../services/api';

export function useTrendingMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await MovieAPI.getTrendingMovies();
      setMovies(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch trending movies');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return { movies, loading, error, refetch: fetchMovies };
}

export function usePopularMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await MovieAPI.getPopularMovies();
      setMovies(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch popular movies');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return { movies, loading, error, refetch: fetchMovies };
}

export function useMovieDetails(id: number) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDetails = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await MovieAPI.getMovieDetails(id);
      setMovie(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch movie details');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  return { movie, loading, error, refetch: fetchDetails };
}

export function useSearchMovies(query: string) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query || query.trim() === '') {
      setMovies([]);
      setLoading(false);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await MovieAPI.searchMovies(query);
        setMovies(data);
      } catch (err: any) {
        setError(err.message || 'Error occurred while searching');
      } finally {
        setLoading(false);
      }
    }, 400); // 400ms debounce rate

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return { movies, loading, error };
}
