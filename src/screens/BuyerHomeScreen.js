import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, TextInput, Modal, Button, Alert } from 'react-native';
import FishCard from '../components/FishCard';
import { useAuth } from '../hooks/useAuth';
import { useNavigation } from '@react-navigation/native';
import api from '../services/api';

const BuyerHomeScreen = () => {
  const { user } = useAuth();
  const [fishListings, setFishListings] = useState([]);
  const [search, setSearch] = useState('');
  const [orderingFish, setOrderingFish] = useState(null); // selected fish for ordering
  const [orderQty, setOrderQty] = useState('1');
  const [modalVisible, setModalVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    // Mock data for now - replace with API call later
    const mockListings = [
      { id: 1, name: 'Salmon', price: 25, seller: 'Fresh Fish Co.', location: 'Nairobi City' },
      { id: 2, name: 'Tuna', price: 30, seller: 'Ocean Catch', location: 'Mombasa' },
      { id: 3, name: 'Nile Perch', price: 20, seller: 'Seafood Market', location: 'Kisumu' },
      { id: 4, name: 'Tilapia', price: 15, seller: 'Bay food', location: 'Nairobi City' },
    ];
    setFishListings(mockListings);
  }, []);

  const filteredListings = search.trim()
    ? fishListings.filter(fish =>
        fish.name.toLowerCase().includes(search.toLowerCase()) ||
        (fish.fishType && fish.fishType.toLowerCase().includes(search.toLowerCase()))
      )
    : fishListings;

  const handleOrder = (fish) => {
    setOrderingFish(fish);
    setOrderQty('1');
    setOrderResult(null);
    setModalVisible(true);
  };

  const handleSubmitOrder = async () => {
    if (!user) return Alert.alert('Login required');
    if (!orderingFish) return;
    const qty = parseInt(orderQty, 10);
    if (!qty || qty < 1) return Alert.alert('Enter valid quantity');
    setSubmitting(true);
    setOrderResult(null);
    try {
      // Simulated order POST (replace with your actual API as needed)
      const res = await api.post(
        '/orders',
        { listingId: orderingFish.id, quantity: qty },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setOrderResult({ status: 'success', order: res.data.order });
    } catch (error) {
      setOrderResult({ status: 'error', message: error?.response?.data?.message || 'Failed to place order' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setModalVisible(false), 1000);
    }
  };

  const renderFishCard = ({ item }) => (
    <FishCard fish={{ ...item, status: 'Available' }} onOrder={handleOrder} />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.welcome}>Welcome, {user?.name || 'Buyer'}!</Text>
          <Text style={styles.subtitle}>Available Fish Listings</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyOrders')}
            style={{marginTop: 16, alignSelf: 'center', backgroundColor: '#4caf50', padding: 10, borderRadius: 8}}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>View My Orders</Text>
          </TouchableOpacity>
          <TextInput
            placeholder="Search by fish type or name"
            value={search}
            onChangeText={setSearch}
            style={{
              marginTop: 20,
              padding: 10,
              borderRadius: 8,
              borderColor: '#ddd',
              borderWidth: 1,
              backgroundColor: '#fff',
              width: '100%',
              fontSize: 16
            }}
          />
        </View>
        <FlatList
          style={styles.list}
          data={filteredListings}
          renderItem={renderFishCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: '#0005', justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ backgroundColor: 'white', padding: 24, borderRadius: 12, width: '80%' }}>
            <Text style={{ fontWeight: 'bold', fontSize: 17, marginBottom: 16 }}>Order {orderingFish?.name}</Text>
            <Text>Price: ${orderingFish?.price} per kg</Text>
            <Text>Enter Quantity (kg):</Text>
            <TextInput
              keyboardType="numeric"
              value={orderQty}
              onChangeText={setOrderQty}
              style={{ borderBottomWidth: 1, borderColor: '#ccc', marginTop: 8, marginBottom: 20, fontSize: 16 }}
            />
            {orderResult?.status === 'success' && (
              <Text style={{ color: 'green', marginBottom: 12 }}>Order placed!</Text>
            )}
            {orderResult?.status === 'error' && (
              <Text style={{ color: 'red', marginBottom: 12 }}>{orderResult.message}</Text>
            )}
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 15 }}>
              <TouchableOpacity disabled={submitting} onPress={() => setModalVisible(false)} style={{ padding: 8 }}>
                <Text style={{ color: '#666', fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                disabled={submitting}
                onPress={handleSubmitOrder}
                style={{ backgroundColor: '#1e88e5', borderRadius: 6, paddingVertical: 8, paddingHorizontal: 20 }}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>{submitting ? 'Placing...' : 'Place Order'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
});

export default BuyerHomeScreen;
