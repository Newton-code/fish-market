import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';

const AuthScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('buyer'); // Default to buyer
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const { login, register } = useAuth();

  const handleAuth = async () => {
    if (loading) return; // Prevent multiple submissions
    
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (!isLogin && !name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
        Alert.alert('Success', 'Logged in successfully');
        // Navigate based on selected role for viewing
        if (role === 'seller') {
          navigation.navigate('SellerHome');
        } else {
          navigation.navigate('BuyerHome');
        }
      } else {
        await register(email, password, role, name); // Pass role and name for registration
        Alert.alert('Success', 'Registered successfully');
        setIsLogin(true);
        setName(''); // Clear name field
      }
    } catch (error) {
      Alert.alert('Error', error.message || 'Something went wrong. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isLogin ? 'Login' : 'Register'}</Text>
      {!isLogin && (
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          editable={!loading}
        />
      )}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        editable={!loading}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        editable={!loading}
      />
      <View style={styles.roleContainer}>
        <Text style={styles.roleLabel}>{isLogin ? 'View as:' : 'Select Role:'}</Text>
        <TouchableOpacity
          style={[styles.roleButton, role === 'buyer' && styles.selectedRole]}
          onPress={() => setRole('buyer')}
        >
          <Text style={[styles.roleText, role === 'buyer' && styles.selectedRoleText]}>Buyer</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roleButton, role === 'seller' && styles.selectedRole]}
          onPress={() => setRole('seller')}
        >
          <Text style={[styles.roleText, role === 'seller' && styles.selectedRoleText]}>Seller</Text>
        </TouchableOpacity>
      </View>
      {loading ? (
        <ActivityIndicator size="large" color="#4caf50" style={{ marginVertical: 20 }} />
      ) : (
        <CustomButton title={isLogin ? 'Login' : 'Register'} onPress={handleAuth} />
      )}
      <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
        <Text style={styles.switchText}>
          {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  roleContainer: {
    marginBottom: 20,
  },
  roleLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  roleButton: {
    borderWidth: 1,
    borderColor: '#4caf50',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
    alignItems: 'center',
  },
  selectedRole: {
    backgroundColor: '#4caf50',
  },
  roleText: {
    fontSize: 16,
    color: '#4caf50',
  },
  selectedRoleText: {
    color: '#fff',
  },
  switchText: {
    textAlign: 'center',
    marginTop: 20,
    color: 'blue',
  },
});

export default AuthScreen;
