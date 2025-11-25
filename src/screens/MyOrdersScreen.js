import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useNavigation } from '@react-navigation/native';

const MyOrdersScreen = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    api.get('/orders', {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    })
      .then(res => {
        setOrders(res.data.orders || []);
        setError(null);
      })
      .catch(err => {
        setError(err?.response?.data?.message || 'Failed to fetch orders');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user]);

  const handleOrderPress = (order) => {
    navigation.navigate('OrderDetails', { orderId: order.id });
  };

  const renderOrder = ({ item }) => (
    <TouchableOpacity style={styles.orderCard} onPress={() => handleOrderPress(item)}>
      <Text style={styles.title}>Order #{item.id}</Text>
      <Text>Status: {item.status}</Text>
      <Text>Total Price: ${item.totalPrice}</Text>
      {item.listing && <Text>Fish: {item.listing.title || item.listing.name}</Text>}
      <Text>Quantity: {item.quantity}</Text>
    </TouchableOpacity>
  );

  if (loading) return <ActivityIndicator style={{ marginTop: 32 }} />;
  if (error) return <Text style={{ color: 'red', marginTop: 32 }}>{error}</Text>;
  if (!orders.length) return <Text style={{ marginTop: 32 }}>No orders found.</Text>;

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        contentContainerStyle={{ padding: 16 }}
        data={orders}
        renderItem={renderOrder}
        keyExtractor={o => o.id.toString()}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0fcff' },
  orderCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 14,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 2,
    fontSize: 16
  }
});

export default MyOrdersScreen;
