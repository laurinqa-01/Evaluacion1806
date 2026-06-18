import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, SafeAreaView, Platform, Modal } from 'react-native';
import motosData from './motos.json';

export default function App() {
  const [selectedMoto, setSelectedMoto] = useState(null);

  const calcularDepreciacion = (precioInicial, kilometraje, llantasParaCambio) => {
    const factorKm = kilometraje / 1000;
    const porcentajeDescuento = factorKm * 0.0005; 
    const descuentoKm = precioInicial * porcentajeDescuento;

    const descuentoLlantas = llantasParaCambio ? 500000 : 0;

    const valorActual = precioInicial - descuentoKm - descuentoLlantas;
    const requierePeritaje = kilometraje > 50000;

    return {
      descuentoKm,
      descuentoLlantas,
      valorActual: valorActual > 0 ? valorActual : 0,
      requierePeritaje
    };
  };

  const renderMotoCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.8}
      onPress={() => setSelectedMoto(item)}
    >
      <Image source={{ uri: item.imagen }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.brandTitle}>{item.marca} <Text style={styles.modelText}>{item.modelo}</Text></Text>
        <Text style={styles.tapHint}>Tap para evaluar depreciación ➔</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.mainHeader}>CONCESIONARIO MULTIMARCA</Text>
      <Text style={styles.subHeader}>Selecciona una moto para calcular su valor real</Text>
      
      <FlatList
        data={motosData}
        keyExtractor={(item) => item.id}
        renderItem={renderMotoCard}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {selectedMoto && (() => {
        const calculos = calcularDepreciacion(
          selectedMoto.precioInicial,
          selectedMoto.kilometraje,
          selectedMoto.llantasParaCambio
        );
        return (
          <Modal animationType="slide" transparent={true} visible={!!selectedMoto}>
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{selectedMoto.marca} {selectedMoto.modelo}</Text>
                
                <View style={styles.divider} />

                {calculos.requierePeritaje && (
                  <View style={styles.peritajeAlert}>
                    <Text style={styles.peritajeAlertText}>⚠️ ALERTA: Requiere realizar peritaje inmediato (+50.000 km)</Text>
                  </View>
                )}

                <View style={styles.calcRow}>
                  <Text style={styles.calcLabel}>Kilometraje actual:</Text>
                  <Text style={styles.calcValue}>{selectedMoto.kilometraje.toLocaleString()} km</Text>
                </View>

                <View style={styles.calcRow}>
                  <Text style={styles.calcLabel}>Estado de llantas:</Text>
                  <Text style={styles.calcValue}>{selectedMoto.llantasParaCambio ? 'Para cambio' : 'Buen estado'}</Text>
                </View>

                <View style={styles.calcRow}>
                  <Text style={styles.calcLabel}>Riesgo mecánico:</Text>
                  <Text style={styles.calcValue}>{calculos.requierePeritaje ? 'Alto (Requiere Peritaje)' : 'Bajo'}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.calcRow}>
                  <Text style={styles.calcLabel}>Precio Inicial:</Text>
                  <Text style={styles.calcValue}>${selectedMoto.precioInicial.toLocaleString()}</Text>
                </View>

                <View style={styles.calcRow}>
                  <Text style={styles.calcLabel}>Depreciación por Kilometraje:</Text>
                  <Text style={styles.discountValue}>- ${calculos.descuentoKm.toLocaleString()}</Text>
                </View>

                <View style={styles.calcRow}>
                  <Text style={styles.calcLabel}>Descuento por Llantas:</Text>
                  <Text style={styles.discountValue}>- ${calculos.descuentoLlantas.toLocaleString()}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.calcRowTotal}>
                  <Text style={styles.totalLabel}>VALOR ACTUAL:</Text>
                  <Text style={styles.totalValue}>${calculos.valorActual.toLocaleString()}</Text>
                </View>

                <TouchableOpacity style={styles.closeButton} onPress={() => setSelectedMoto(null)}>
                  <Text style={styles.closeButtonText}>Cerrar Evaluación</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        );
      })()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  mainHeader: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
  },
  subHeader: {
    color: '#AAAAAA',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 15,
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 15,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  modelText: {
    color: '#FFCC00',
  },
  tapHint: {
    color: '#888888',
    fontSize: 12,
    marginTop: 5,
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#222222',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 25,
    borderTopWidth: 2,
    borderColor: '#FFCC00',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#333333',
    marginVertical: 15,
  },
  peritajeAlert: {
    backgroundColor: '#D32F2F',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  peritajeAlertText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  calcRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 25,
  },
  calcLabel: {
    color: '#AAAAAA',
    fontSize: 14,
  },
  calcValue: {
    color: '#FFFFFF',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 14,
  },
  discountValue: {
    color: '#FF4444',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 14,
  },
  totalLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalValue: {
    color: '#FFCC00',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#FFCC00',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});