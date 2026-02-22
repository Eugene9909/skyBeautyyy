import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

type Props = {
  service: any;
  onPress: () => void;
};

export default function ServiceCard({ service, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: service.image }} style={styles.image} />
      {service.avatar ? (
        <Image source={{ uri: service.avatar }} style={styles.avatar} />
      ) : null}
      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.title}>{service.title}</Text>
        <Text style={styles.meta}>{service.category} • {service.duration}m</Text>
        {service.provider ? <Text style={styles.provider}>{service.provider}</Text> : null}
        <View style={styles.row}>
          <Text style={styles.price}>${service.price}</Text>
          <Text style={styles.rating}>★ {service.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 8,
    overflow: 'hidden',
    width: 160,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 100,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    position: 'absolute',
    top: 8,
    left: 8,
    borderWidth: 2,
    borderColor: '#fff',
  },
  body: {
    padding: 8,
  },
  title: {
    fontWeight: '600',
    fontSize: 14,
  },
  meta: {
    color: '#6B7280',
    fontSize: 12,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    alignItems: 'center',
  },
  price: {
    fontWeight: '700',
  },
  rating: {
    color: '#F59E0B',
    fontWeight: '600',
  },
  provider: {
    color: '#374151',
    fontSize: 12,
    marginTop: 6,
    fontWeight: '600',
  },
});
