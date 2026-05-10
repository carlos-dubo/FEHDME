import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
const Buscar = ({ onFiltrar }) => {
  const [termino, setTermino] = useState('');

  const manejarBusqueda = () => {
    onFiltrar(termino);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Buscar por DNI, Nombre, Estatus o Pais:</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe aquí..."
        value={termino}
        onChangeText={setTermino} // Actualiza el estado local
        onSubmitEditing={manejarBusqueda} // Se activa al dar "Enter"
        returnKeyType="search"
      />
    </View>
  );
 
};
const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#343535',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    height: 45,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    fontSize: 16,
    paddingHorizontal: 5,
  },
});


export default Buscar;
