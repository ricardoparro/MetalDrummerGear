import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform, View, Text, TextInput, TouchableOpacity, useWindowDimensions, StyleSheet } from 'react-native';

// Reading a module-scope cache alone won't cause React to repaint on a cold visit.
export function useDirectoryModule(load, current) {
  const [data, setData] = useState(current);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (data) return;
    let active = true;
    load().then(module => { if (active) setData(module); })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [load, data]);
  return { data, error };
}

export function DirectoryStatus({ theme, error }) {
  return (
    <Text accessibilityLiveRegion="polite" style={{ color: theme.secondaryText, paddingVertical: 20 }}>
      {error ? 'Unable to load this directory. Please refresh the page.' : 'Loading…'}
    </Text>
  );
}

export function DirectorySearch({ theme, label, value, onChange, count }) {
  return (
    <View style={styles.search}>
      <TextInput
        value={value}
        onChangeText={onChange}
        accessibilityLabel={label}
        placeholder={label}
        placeholderTextColor={theme.secondaryText}
        autoCapitalize="none"
        autoCorrect={false}
        style={[styles.input, { color: theme.text, backgroundColor: theme.card, borderColor: theme.border }]}
      />
      <View style={styles.searchResults}>
        <Text accessibilityLiveRegion="polite" style={{ color: theme.secondaryText }}>
          {count ? `${count} result${count === 1 ? '' : 's'}` : 'No matches. Try another search.'}
        </Text>
        {!!value && <TouchableOpacity onPress={() => onChange('')} accessibilityRole="button">
          <Text style={{ color: theme.artistLink, padding: 8 }}>Clear search</Text>
        </TouchableOpacity>}
      </View>
    </View>
  );
}

// Share a single viewport subscription across long article and ranking directories.
const ColumnWidth = createContext('100%');

export function DirectoryGrid({ children }) {
  const { width } = useWindowDimensions();
  const column = width < 768 ? '100%' : Platform.OS === 'web' ? 'calc(50% - 8px)' : '48%';
  return (
    <ColumnWidth.Provider value={column}>
      <View style={styles.grid}>{children}</View>
    </ColumnWidth.Provider>
  );
}

export function DirectoryCard({theme, title, description, meta, href, onPress, label, compact = false}) {
  const width = useContext(ColumnWidth);
  return (
    <TouchableOpacity
      href={Platform.OS === 'web' ? href : undefined}
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={label || title}
      style={[styles.card, {
        width,
        backgroundColor: theme.card, borderColor: theme.border,
      }]}
    >
      <View style={{flex: 1, gap: 5}}>
        <Text style={[styles.title, {color: theme.text}, compact && {fontSize: 16, lineHeight: 22}]}>{title}</Text>
        {!!description && <Text style={[styles.description, {color: theme.secondaryText}]} numberOfLines={3}>{description}</Text>}
        {!!meta && <Text style={[styles.meta, {color: theme.artistGenre}]}>{meta}</Text>}
      </View>
      <Text style={{fontSize: 22, color: theme.artistLink}} aria-hidden>→</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  grid: {flexDirection: 'row', flexWrap: 'wrap', gap: 16},
  card: {borderRadius: 12, borderWidth: 1, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 16},
  title: {fontWeight: '700', fontSize: 18, lineHeight: 24},
  description: {fontSize: 15, lineHeight: 21},
  meta: {fontSize: 14, lineHeight: 19, fontStyle: 'italic'},
  search: {marginBottom: 8},
  input: {borderRadius: 9, borderWidth: 1, fontSize: 16, paddingHorizontal: 14, height: 48},
  searchResults: {minHeight: 42, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap'},
});
