import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SERVICES, CATEGORIES } from '../data/services';
import ServiceCard from '../../components/ServiceCard';
import ServiceModal from '../../components/ServiceModal';
import { useThemeMode } from '@/app/providers/ThemeProvider';
import { Colors } from '@/constants/theme';

const { width } = Dimensions.get('window');

export default function ServicesScreen() {
  const { mode, setMode, resolvedScheme } = useThemeMode();
  const colors = Colors[resolvedScheme];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'none' | 'price' | 'duration' | 'rating'>('none');
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [bookingVisible, setBookingVisible] = useState(false);
  const [bookName, setBookName] = useState('');
  const [bookWhen, setBookWhen] = useState('');
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [confirmationVisible, setConfirmationVisible] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  const toggleSort = () => {
    const order: any[] = ['none', 'price', 'duration', 'rating'];
    const next = order[(order.indexOf(sortBy) + 1) % order.length];
    setSortBy(next);
  };

  const toggleTheme = () => {
    const opts: ['light', 'dark', 'system'] = ['light', 'dark', 'system'];
    const idx = opts.indexOf(mode);
    setMode(opts[(idx + 1) % opts.length]);
  };

  const filtered = useMemo(() => {
    let list = SERVICES.slice();
    if (category !== 'All') list = list.filter((s) => s.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((s) => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));
    }
    if (sortBy === 'price') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'duration') list.sort((a, b) => a.duration - b.duration);
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, query, sortBy]);

  function openDetails(s: any) {
    setSelectedService(s);
    setDetailsVisible(true);
  }

  function handleBook() {
    setDetailsVisible(false);
    setSelectedDuration(null);
    setBookingVisible(true);
  }

  function confirmBooking() {
    const duration = selectedDuration || selectedService?.duration;
    const refNumber = `BK${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingReference(refNumber);
    setBookingVisible(false);
    setConfirmationVisible(true);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.header, { color: colors.text }]}>Services</Text>
        <TouchableOpacity style={[styles.themeBtn, { backgroundColor: colors.icon }]} onPress={toggleTheme}>
          <Text style={{ color: colors.background, fontSize: 12, fontWeight: '700' }}>{mode[0].toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.controlsRow}>
        <TextInput
          placeholder="Search services"
          value={query}
          onChangeText={setQuery}
          style={[styles.search, { backgroundColor: colors.icon + '20', color: colors.text, borderColor: colors.icon }]}
          placeholderTextColor={colors.icon}
        />
        <TouchableOpacity style={[styles.sortBtn, { backgroundColor: colors.icon + '20' }]} onPress={toggleSort}>
          <Text style={[styles.sortText, { color: colors.text }]}>{sortBy === 'none' ? 'Sort' : `Sort: ${sortBy}`}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsContainer}>
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.pill,
                active
                  ? [styles.activePill, { backgroundColor: colors.tint }]
                  : { backgroundColor: colors.icon + '15' },
              ]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.pillText, active ? { color: colors.background } : { color: colors.text }]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => <ServiceCard service={item} onPress={() => openDetails(item)} />}
      />

      <ServiceModal
        visible={detailsVisible}
        service={selectedService}
        onClose={() => setDetailsVisible(false)}
        onBook={handleBook}
      />

      <Modal visible={bookingVisible} animationType="slide" transparent>
        <View style={[styles.bookBackdrop, { backgroundColor: 'rgba(0,0,0,0.4)' }]}>
          <View style={[styles.bookCard, { backgroundColor: colors.background }]}>
            <Text style={[styles.bookTitle, { color: colors.text }]}>Book: {selectedService?.title}</Text>
            <Text style={[styles.sectionLabel, { color: colors.text }]}>Select Duration</Text>
            <View style={styles.durationRow}>
              {selectedService?.durationOptions?.map((dur: number) => (
                <TouchableOpacity
                  key={dur}
                  style={[
                    styles.durationBtn,
                    selectedDuration === dur
                      ? { backgroundColor: colors.tint }
                      : { backgroundColor: colors.icon + '20' },
                  ]}
                  onPress={() => setSelectedDuration(dur)}
                >
                  <Text style={[styles.durationText, selectedDuration === dur ? { color: colors.background } : { color: colors.text }]}>
                    {dur}m
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            
            
            
            
            <TextInput
              placeholder="Your name"
              value={bookName}
              onChangeText={setBookName}
              style={[styles.input, { borderColor: colors.icon, color: colors.text }]}
              placeholderTextColor={colors.icon}
            />
            <TextInput
              placeholder="Preferred time (e.g. 2026-03-01 14:00)"
              value={bookWhen}
              onChangeText={setBookWhen}
              style={[styles.input, { borderColor: colors.icon, color: colors.text }]}
              placeholderTextColor={colors.icon}
            />
            <View style={styles.bookActions}>
              <TouchableOpacity onPress={() => setBookingVisible(false)} style={styles.cancelBtn}>
                <Text style={[styles.cancelText, { color: colors.icon }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={confirmBooking} style={[styles.confirmBtn, { backgroundColor: colors.tint }]}>
                <Text style={[styles.confirmText, { color: colors.background }]}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={confirmationVisible} animationType="fade" transparent>
        <View style={[styles.bookBackdrop, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <View style={[styles.confirmationCard, { backgroundColor: colors.background }]}>
            <Text style={[styles.confirmationTitle, { color: colors.tint }]}>✓ Booking Confirmed!</Text>
            <Text style={[styles.refNumber, { color: colors.icon }]}>Ref: {bookingReference}</Text>

            <View style={[styles.confirmationDetail, { borderBottomColor: colors.icon + '20' }]}>
              <Text style={[styles.confirmationLabel, { color: colors.icon }]}>Service</Text>
              <Text style={[styles.confirmationValue, { color: colors.text }]}>{selectedService?.title}</Text>
            </View>

            <View style={[styles.confirmationDetail, { borderBottomColor: colors.icon + '20' }]}>
              <Text style={[styles.confirmationLabel, { color: colors.icon }]}>Provider</Text>
              <Text style={[styles.confirmationValue, { color: colors.text }]}>{selectedService?.provider}</Text>
            </View>

            <View style={[styles.confirmationDetail, { borderBottomColor: colors.icon + '20' }]}>
              <Text style={[styles.confirmationLabel, { color: colors.icon }]}>Duration</Text>
              <Text style={[styles.confirmationValue, { color: colors.text }]}>{selectedDuration || selectedService?.duration} minutes</Text>
            </View>

            <View style={[styles.confirmationDetail, { borderBottomColor: colors.icon + '20' }]}>
              <Text style={[styles.confirmationLabel, { color: colors.icon }]}>Customer</Text>
              <Text style={[styles.confirmationValue, { color: colors.text }]}>{bookName || 'Guest'}</Text>
            </View>

            <View style={[styles.confirmationDetail, { borderBottomColor: colors.icon + '20' }]}>
              <Text style={[styles.confirmationLabel, { color: colors.icon }]}>Date & Time</Text>
              <Text style={[styles.confirmationValue, { color: colors.text }]}>{bookWhen || 'TBD'}</Text>
            </View>

            <TouchableOpacity
              onPress={() => {
                setConfirmationVisible(false);
                setBookName('');
                setBookWhen('');
                setSelectedDuration(null);
                setBookingReference('');
              }}
              style={[styles.doneBtn, { backgroundColor: colors.tint }]}
            >
              <Text style={[styles.doneBtnText, { color: colors.background }]}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  header: { fontSize: 20, fontWeight: '700' },
  themeBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  controlsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  search: { flex: 1, borderRadius: 10, paddingHorizontal: 12, height: 40, borderWidth: 1 },
  sortBtn: { marginLeft: 10, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  sortText: { fontWeight: '600' },
  pillsContainer: { marginBottom: 10 },
  pill: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, marginRight: 8 },
  activePill: { backgroundColor: '#1E88E5' },
  pillText: { fontWeight: '600' },
  bookBackdrop: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  bookCard: { width: '90%', padding: 14, borderRadius: 12 },
  bookTitle: { fontSize: 16, fontWeight: '700', marginBottom: 10 },
  sectionLabel: { fontSize: 14, fontWeight: '700', marginTop: 10, marginBottom: 8 },
  durationRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 12, gap: 8 },
  durationBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, flex: 1, alignItems: 'center' },
  durationText: { fontWeight: '600', fontSize: 13 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginTop: 8 },
  bookActions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 },
  cancelBtn: { padding: 10, marginRight: 8 },
  cancelText: { fontWeight: '600' },
  confirmBtn: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8 },
  confirmText: { fontWeight: '700' },
  confirmationCard: { width: '85%', padding: 20, borderRadius: 16, alignItems: 'center' },
  confirmationTitle: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  refNumber: { fontSize: 12, fontWeight: '600', marginBottom: 16, letterSpacing: 1 },
  confirmationDetail: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  confirmationLabel: { fontSize: 12, fontWeight: '600' },
  confirmationValue: { fontSize: 13, fontWeight: '600' },
  doneBtn: { width: '100%', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  doneBtnText: { fontWeight: '700', fontSize: 14 },
});


