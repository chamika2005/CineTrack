import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MovieCard } from '@/components/MovieCard';
import { EmptyState } from '@/components/EmptyState';
import { useWatchlistStore } from '@/store/useWatchlistStore';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function WatchlistScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { watchlist } = useWatchlistStore();

  const isEmpty = watchlist.length === 0;

  const handleBrowseMovies = () => {
    // Navigate to Home tab
    router.replace('/');
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="subtitle" style={styles.headerTitle}>
          Watchlist
        </ThemedText>

        {isEmpty ? (
          <View style={styles.emptyContainer}>
            <EmptyState
              title="Watchlist is Empty"
              description="Keep track of movies you want to watch. Tap 'Add to Watchlist' on any movie details page."
              symbolName={{ ios: 'bookmark.fill', android: 'bookmark', web: 'bookmark' }}
              actionLabel="Browse Movies"
              onActionPress={handleBrowseMovies}
            />
          </View>
        ) : (
          <ScrollView
            style={styles.resultsScroll}
            contentContainerStyle={styles.resultsContent}
            showsVerticalScrollIndicator={false}
          >
            <ThemedText type="small" themeColor="textSecondary" style={styles.resultsCount}>
              YOU HAVE {watchlist.length} SAVED {watchlist.length === 1 ? 'MOVIE' : 'MOVIES'}
            </ThemedText>
            <View style={styles.movieGrid}>
              {watchlist.map((movie) => (
                <MovieCard key={movie.id} movie={movie} variant="grid" />
              ))}
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: Spacing.three,
    marginBottom: Spacing.one,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultsScroll: {
    flex: 1,
  },
  resultsContent: {
    paddingBottom: Spacing.four,
  },
  resultsCount: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: Spacing.three,
    marginTop: Spacing.two,
  },
  movieGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
