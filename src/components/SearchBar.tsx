import React from 'react';
import { StyleSheet, TextInput, Pressable, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { Colors, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder = 'Search movies...' }: SearchBarProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundElement }]}>
      <SymbolView
        name={{ ios: 'magnifyingglass', android: 'search', web: 'search' } as any}
        size={18}
        tintColor={theme.textSecondary}
        style={styles.searchIcon}
      />
      <TextInput
        style={[styles.input, { color: theme.text }]}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.trim().length > 0 && (
        <Pressable 
          onPress={() => onChangeText('')} 
          style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
        >
          <SymbolView
            name={{ ios: 'xmark.circle.fill', android: 'close', web: 'close' } as any}
            size={18}
            tintColor={theme.textSecondary}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    height: 48,
    marginVertical: Spacing.two,
  },
  searchIcon: {
    marginRight: Spacing.two,
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: '100%',
    padding: 0, // resets Android padding
  },
  clearButton: {
    padding: Spacing.one,
  },
  pressed: {
    opacity: 0.7,
  },
});
