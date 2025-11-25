import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, SafeAreaView } from 'react-native';
import { useRoute } from '@react-navigation/native';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';

const OrderDetailsScreen = () => {
  const { user } = useAuth();
  const route = useRoute();
  const { orderId } = route.params || {};
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!orderId || !user) return;
    setLoading(true);
    api.get(`/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    })
      .then(res => {
        setOrder(res.data.order || res.data);
        setError(null);
      })
      .catch(err => {
        setError(err?.response?.data?.message || 'Failed to fetch order');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [orderId, user]);

  if (loading) return <ActivityIndicator style={{ marginTop: 32 }} />;
  if (error) return <Text style={{ color: 'red', marginTop: 32 }}>{error}</Text>;
  if (!order) return <Text style={{ marginTop: 32 }}>Order not found.</Text>;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        <Text style={styles.title}>Order #{order.id}</Text>
        <Text>Status: {order.status}</Text>
        <Text>Total Price: ${order.totalPrice}</Text>
        <Text>Quantity: {order.quantity}</Text>
        {order.listing && (
          <>
            <Text>Fish: {order.listing.title || order.listing.name}</Text>
            <Text>Fish Type: {order.listing.fishType || '-'}</Text>
            <Text>Price per Kg: ${order.listing.price}</Text>
          </>
        )}
        {order.listing?.seller && (
          <Text>Seller: {order.listing.seller.name}</Text>
        )}
        {order.payment && (
          <Text>Payment: {order.payment.status} via {order.payment.method}</Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0fcff' },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 22,
    borderRadius: 12,
    shadowColor: '#111',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    fontSize: 18,
    color: '#4caf50'
  }
});

export default OrderDetailsScreen;
