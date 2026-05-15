import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ProductCard = ({ product, onPress }) => {
  const getStockColor = (stock) => {
    if (stock <= 0) return '#e74c3c';
    if (stock < 10) return '#f39c12';
    return '#27ae60';
  };

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress && onPress(product)}>
      <View style={styles.header}>
        <Text style={styles.id}>ID: {product.id}</Text>
        <View style={[styles.stockBadge, { backgroundColor: getStockColor(product.stock) }]}>
          <Text style={styles.stockText}>Stock: {product.stock}</Text>
        </View>
      </View>
      <Text style={styles.name}>{product.nombre}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  id: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: 'bold',
  },
  stockBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  stockText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
});

export default ProductCard;