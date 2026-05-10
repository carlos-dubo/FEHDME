import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  FlatList, 
  StyleSheet,
  Dimensions
} from 'react-native';

const { height } = Dimensions.get('window');

const PAISES = [
  { id: '1', nombre: 'Sin codigo de area', codigo: 'selesccione su pais', bandera: '', iso: '' },
  { id: '2', nombre: 'Honduras', codigo: 'Honduras', bandera: '🇭🇳', iso: 'HN' },
  { id: '3', nombre: 'Estados Unidos', codigo: 'Estados Unidos', bandera: '🇺🇸', iso: 'US' },
  { id: '4', nombre: 'Guatemala', codigo: 'Guatemala', bandera: '🇬🇹', iso: 'GT' },
  { id: '5', nombre: 'El Salvador', codigo: 'El Salvador', bandera: '🇸🇻', iso: 'SV' },
  { id: '6', nombre: 'Costa Rica', codigo: 'Costa Rica', bandera: '🇨🇷', iso: 'CR' },
];

const SelectorPaisOrigen = ({ codigoSeleccionado, onSelect }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const paisActual = PAISES.find(p => p.codigo === codigoSeleccionado) || PAISES[0];

  const handleSelect = (pais) => {
    onSelect(pais.codigo);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Pais de Origen</Text>
      <TouchableOpacity 
        style={styles.boton} 
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.textoBoton}>
          {paisActual.bandera} {paisActual.codigo}
        </Text>
      </TouchableOpacity>

      <Modal 
        visible={modalVisible} 
        transparent={true} 
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.overlay} 
          activeOpacity={1} 
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.indicator} />
            <Text style={styles.titulo}>Selecciona tu país de origen</Text>
            
            <FlatList
              data={PAISES}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.item} 
                  onPress={() => handleSelect(item)}
                >
                  <Text style={styles.bandera}>{item.bandera}</Text>
                  <Text style={styles.nombre}>{item.nombre}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%' },
  label: { fontSize: 14, color: '#151617', marginBottom: 5, fontWeight: '600' },
  boton: {
    marginBottom: 20,
    height: 40,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  textoBoton: { fontSize: 16, color: '#333' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: height * 0.5,
  },
  indicator: {
    width: 40,
    height: 5,
    backgroundColor: '#ccc',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 10,
  },
  titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a', textAlign: 'center' },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  bandera: { fontSize: 24, marginRight: 15 },
  nombre: { flex: 1, fontSize: 16, color: '#333' },
  codigo: { fontSize: 16, color: '#666', fontWeight: '500' },
});

export default SelectorPaisOrigen;