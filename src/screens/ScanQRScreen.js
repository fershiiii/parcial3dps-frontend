import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import api from "../services/api";

export default function ScanQRScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(true);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stockUpdate, setStockUpdate] = useState(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  const handleBarCodeScanned = async ({ data }) => {
    if (!scanning) return;

    setScanning(false);
    setLoading(true);
    setProduct(null);

    try {
      const response = await api.get(`/productos/${data}`);
      setProduct(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        Alert.alert("Error", "Producto no encontrado");
      } else {
        Alert.alert("Error", "No se pudo consultar el producto");
      }
      setScanning(true);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStock = async (cantidad) => {
    if (!product) return;

    if (cantidad <= 0) {
      Alert.alert("Error", "La cantidad debe ser mayor a 0");
      return;
    }

    if (product.stock - cantidad < 0) {
      Alert.alert(
        "Error",
        `Stock insuficiente. Solo hay ${product.stock} unidades`,
      );
      return;
    }

    try {
      const response = await api.put(`/productos/${product.id}`, {
        cantidad: cantidad,
      });

      setProduct(response.data);
      setStockUpdate(cantidad);

      Alert.alert("Éxito", `Stock actualizado: -${cantidad} unidades`);

      setTimeout(() => setStockUpdate(null), 3000);
    } catch (error) {
      Alert.alert(
        "Error",
        error.response?.data?.message || "Error al actualizar stock",
      );
    }
  };

  const handleNewScan = () => {
    setProduct(null);
    setStockUpdate(null);
    setScanning(true);
  };

  if (!permission?.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>
          Necesitamos permiso para usar la cámara
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Permitir Cámara</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Consultando producto...</Text>
      </View>
    );
  }

  if (product) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.productCard}>
          <Text style={styles.productTitle}>Producto Encontrado</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>ID:</Text>
            <Text style={styles.value}>{product.id}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Nombre:</Text>
            <Text style={styles.value}>{product.nombre}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Stock Actual:</Text>
            <Text style={[styles.value, styles.stockValue]}>
              {product.stock}
            </Text>
          </View>

          {stockUpdate && (
            <View style={styles.updateAlert}>
              <Text style={styles.updateText}>
                ✓ Stock reducido en {stockUpdate} unidades
              </Text>
            </View>
          )}

          <Text style={styles.sectionTitle}>Registrar Salida</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.stockButton, { backgroundColor: "#e67e22" }]}
              onPress={() => handleUpdateStock(1)}
            >
              <Text style={styles.stockButtonText}>-1</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.stockButton, { backgroundColor: "#e67e22" }]}
              onPress={() => handleUpdateStock(5)}
            >
              <Text style={styles.stockButtonText}>-5</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.stockButton, { backgroundColor: "#e67e22" }]}
              onPress={() => handleUpdateStock(10)}
            >
              <Text style={styles.stockButtonText}>-10</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.newScanButton}
            onPress={handleNewScan}
          >
            <Text style={styles.newScanText}>Escanear otro producto</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
      >
        <View style={styles.overlay}>
          <View style={styles.scanArea} />
          <Text style={styles.scanText}>Escanea el código QR del producto</Text>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  scanArea: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "transparent",
  },
  scanText: {
    color: "#fff",
    fontSize: 16,
    marginTop: 20,
    textAlign: "center",
  },
  productCard: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 15,
  },
  productTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#7f8c8d",
  },
  value: {
    fontSize: 16,
    color: "#2c3e50",
  },
  stockValue: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#27ae60",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
    marginTop: 20,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  stockButton: {
    padding: 15,
    borderRadius: 10,
    minWidth: 80,
    alignItems: "center",
  },
  stockButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  newScanButton: {
    backgroundColor: "#3498db",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  newScanText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  updateAlert: {
    backgroundColor: "#d4edda",
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
  },
  updateText: {
    color: "#155724",
    textAlign: "center",
  },
  permissionText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#3498db",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingText: {
    color: "#fff",
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },
});
