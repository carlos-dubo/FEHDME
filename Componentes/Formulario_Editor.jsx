import React from 'react';
import { View, Text, TextInput, Switch, TouchableOpacity, StyleSheet } from 'react-native';

const formatearLabel = (texto) => {
  return texto
    .replace(/_/g, ' ')
    .split(' ')
    .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
    .join(' ');
};

const FormularioEditor = ({ objeto, onChange }) => {
  return (
    <View style={styles.container}>
      {objeto  &&  Object.entries(objeto).map(([clave, valor]) => (
        <View key={clave} style={styles.campo}>
          <Text style={styles.label}>{formatearLabel(clave)}</Text>
          
          {/* Input para booleanos */}
          {typeof valor === 'boolean' && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 15 }}>
              <Text style={{ color: !valor ? '#0f2345' : '#767577' }}>Femenino</Text>
              <Switch
                value={valor}
                onValueChange={(nuevoValor) => onChange(clave, nuevoValor)}
                trackColor={{ false: '#767577', true: '#0f2345' }}
                thumbColor={valor ? '#f0e075' : '#df24df'}
              />
              <Text style={{ color: valor ? '#0f2345' : '#767577' }}>Masculino</Text>
            </View>
          )}
          
          {/* Input para números */}
          {typeof valor === 'number' && (
            <TextInput
              style={styles.input}
              value={String(valor)}
              onChangeText={(texto) => {
                const numero = texto === '' ? 0 : Number(texto);
                if (!isNaN(numero)) onChange(clave, numero);
              }}
              keyboardType="numeric"
              placeholder="Ingrese un número"
            />
          )}
          
          {/* Input para texto */}
          {typeof valor === 'string' && (
            <TextInput
              style={styles.input}
              value={valor}
              onChangeText={(texto) => onChange(clave, texto)}
              placeholder={`Ingrese ${formatearLabel(clave).toLowerCase()}`}
              numberOfLines={4}
              multiline
            />
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  campo: {
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fff',
  },
});

export default FormularioEditor;