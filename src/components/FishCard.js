import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const FishCard = ({ fish, onOrder }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{fish.name}</Text>
      <Text style={styles.price}>${fish.price} per kg</Text>
      <Text style={styles.seller}>Seller: {fish.seller}</Text>
      {fish.location && <Text style={styles.location}>Location: {fish.location}</Text>}
      {fish.status && (
        <View style={[styles.statusBadge, fish.status === 'Available' ? styles.available : styles.unavailable]}>
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>{fish.status}</Text>
        </View>
      )}
      {onOrder && (
        <TouchableOpacity style={styles.orderBtn} onPress={() => onOrder(fish)}>
          <Text style={styles.orderBtnText}>Order</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: '#4caf50', // Green accent
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32', // Dark green
  },
  price: {
    fontSize: 16,
    color: '#ff9800', // Orange for price
    marginTop: 5,
    fontWeight: 'bold',
  },
  seller: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  statusBadge: {
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    borderRadius: 6,
  },
  available: {
    backgroundColor: '#2ecc40',
  },
  unavailable: {
    backgroundColor: '#bdbdbd',
  },
  orderBtn: {
    marginTop: 14,
    backgroundColor: '#1e88e5',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'flex-start'
  },
  orderBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15
  }
});

export default FishCard;
