import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { useNavigation } from '@react-navigation/native';

const SellerHomeScreen = () => {
  const { user } = useAuth();
  const [myListings, setMyListings] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    // Mock data for now - replace with API call later
    const mockListings = [
      { id: 1, name: 'Salmon', price: 25, quantity: 50, status: 'Available' },
      { id: 2, name: 'Tuna', price: 30, quantity: 30, status: 'Available' },
      { id: 3, name: 'Cod', price: 20, quantity: 40, status: 'Low Stock' },
    ];
    setMyListings(mockListings);
  }, []);

  const renderListing = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.price}>${item.price} per kg</Text>
      <Text style={styles.quantity}>Quantity: {item.quantity} kg</Text>
      {item.location && <Text style={styles.location}>Location: {item.location}</Text>}
      <Text style={[styles.status, item.status === 'Low Stock' && styles.lowStock]}>
        Status: {item.status}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.welcome}>Welcome, {user?.name || 'Seller'}!</Text>
          <Text style={styles.subtitle}>Your Fish Listings</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyOrders')}
            style={{marginTop: 16, alignSelf: 'center', backgroundColor: '#4caf50', padding: 10, borderRadius: 8}}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>View My Orders</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          style={styles.list}
          data={myListings}
          renderItem={renderListing}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#e8f5e8', // Light green background
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e8f5e8',
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d32', // Dark green
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#4caf50', // Medium green
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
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
  quantity: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  status: {
    fontSize: 14,
    color: '#4caf50',
    marginTop: 5,
    fontWeight: 'bold',
  },
  lowStock: {
    color: '#ff5722', // Red for low stock
  },
});

export default SellerHomeScreen;
