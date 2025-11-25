import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import BuyerHomeScreen from '../screens/BuyerHomeScreen';
import SellerHomeScreen from '../screens/SellerHomeScreen';
import OrderDetailsScreen from '../screens/OrderDetailsScreen';
import MyOrdersScreen from '../screens/MyOrdersScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="BuyerHome" component={BuyerHomeScreen} />
      <Stack.Screen name="SellerHome" component={SellerHomeScreen} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
      <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
