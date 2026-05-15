import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from './constants';

// Para tokens (más seguro)
export const storeToken = async (token) => {
  try {
    if (Platform.OS === 'web') {
      await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
    } else {
      await SecureStore.setItemAsync(STORAGE_KEYS.TOKEN, token);
    }
  } catch (error) {
    console.error('Error storing token:', error);
  }
};

export const getToken = async () => {
  try {
    if (Platform.OS === 'web') {
      return await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
    } else {
      return await SecureStore.getItemAsync(STORAGE_KEYS.TOKEN);
    }
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

export const removeToken = async () => {
  try {
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
    } else {
      await SecureStore.deleteItemAsync(STORAGE_KEYS.TOKEN);
    }
  } catch (error) {
    console.error('Error removing token:', error);
  }
};

// Para datos de usuario
export const storeUser = async (user) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } catch (error) {
    console.error('Error storing user:', error);
  }
};

export const getUser = async () => {
  try {
    const userJson = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return userJson ? JSON.parse(userJson) : null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

export const removeUser = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER);
  } catch (error) {
    console.error('Error removing user:', error);
  }
};

export const clearAllStorage = async () => {
  await removeToken();
  await removeUser();
};