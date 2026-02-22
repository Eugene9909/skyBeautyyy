import React from 'react';
import { Modal, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

type Props = {
  visible: boolean;
  service: any | null;
  onClose: () => void;
  onBook: () => void;
};

export default function ServiceModal({ visible, service, onClose, onBook }: Props) {
  if (!service) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={s.backdrop}>
        <View style={s.card}>
          <Image source={{ uri: service.image }} style={s.image} />
          <View style={s.headerRow}>
            {service.avatar ? <Image source={{ uri: service.avatar }} style={s.avatar} /> : null}
            <View style={{ marginLeft: 10 }}>
              <Text style={s.title}>{service.title}</Text>
              {service.provider ? <Text style={s.provider}>{service.provider}</Text> : null}
            </View>
          </View>
          <Text style={s.meta}>{service.category} • {service.duration} minutes</Text>
          <Text style={s.desc}>{service.description}</Text>
          <View style={s.row}>
            <Text style={s.price}>${service.price}</Text>
            <Text style={s.rating}>★ {service.rating}</Text>
          </View>
          <View style={s.actions}>
            <TouchableOpacity style={s.closeBtn} onPress={onClose}>
              <Text style={s.closeText}>Close</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.bookBtn} onPress={onBook}>
              <Text style={s.bookText}>Book</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'stretch',
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 8,
  },
  title: { fontSize: 18, fontWeight: '700', marginTop: 10 },
  meta: { color: '#6B7280', marginTop: 6 },
  desc: { marginTop: 10, color: '#374151' },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: '#eee' },
  provider: { color: '#6B7280', fontSize: 13 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  price: { fontWeight: '700', fontSize: 16 },
  rating: { color: '#F59E0B', fontWeight: '700' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 14 },
  closeBtn: { padding: 10, marginRight: 8 },
  closeText: { color: '#6B7280' },
  bookBtn: { backgroundColor: '#1E88E5', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  bookText: { color: '#fff', fontWeight: '700' },
});
