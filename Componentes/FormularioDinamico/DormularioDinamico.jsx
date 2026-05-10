import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { BlurView } from 'expo-blur';
import { db } from '../bd/firebase'
import { collection, addDoc } from 'firebase/firestore';
import { useNavigation } from "@react-navigation/native";

const DynamicForm = ({ schema, collectionName }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const navigation = useNavigation();

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: false });
    }
  };

  const validateAndSubmit = async () => {
    let newErrors = {};
    let isValid = true;

    schema.forEach((field) => {
      if (field.obligatorio && !formData[field.nombre]) {
        newErrors[field.nombre] = true;
        isValid = false;
      }
    });

    if (!isValid) {
      setErrors(newErrors);
      Alert.alert('Error', 'Por favor completa los campos obligatorios marcados con *');
      return;
    }

    try {
      await addDoc(collection(db, collectionName), {
        ...formData,
        createdAt: new Date(),
      });
      Alert.alert('Éxito', 'Datos guardados correctamente');
      setFormData({});
    } catch (e) {
      console.error("Error al guardar: ", e);
      Alert.alert('Error', 'No se pudo conectar con la base de datos');
    }
  };

  const handleVolver = () => {
    navigation.navigate('login');
  };

  return (
    <View style={styles.container}>
      {/* Fondo con efecto blur */}
      <BlurView intensity={80} tint="light" style={styles.blurBackground}>
        {/* Contenido del formulario */}
        <View style={styles.formContainer}>
          {schema.map((item, index) => (
            <View key={index} style={styles.fieldContainer}>
              <Text style={styles.label}>
                {item.nombre} {item.obligatorio && <Text style={{ color: 'red' }}>*</Text>}
              </Text>
              <TextInput
                style={[styles.input, errors[item.nombre] && styles.inputError]}
                value={formData[item.nombre] || ''}
                onChangeText={(value) => handleInputChange(item.nombre, value)}
                placeholder={`Ingrese ${item.nombre.toLowerCase()}`}
                placeholderTextColor="#999"
              />
            </View>
          ))}

          <TouchableOpacity style={styles.button} onPress={validateAndSubmit}>
            <Text style={styles.buttonText}>Enviar Registro</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={handleVolver} style={[styles.button, { backgroundColor: '#1f6cf090' }]}>
            <Text style={styles.buttonText}>Volver al Login</Text>
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#000', // Color de fondo debajo del blur
  },
  blurBackground: {
    flex: 1,
    justifyContent: 'center',
  },
  formContainer: { 
    padding: 20,
    margin: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    // Shadow para dar profundidad
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fieldContainer: { marginBottom: 15 },
  label: { 
    fontSize: 16, 
    fontWeight: '600', 
    marginBottom: 5, 
    color: '#333' 
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff'
  },
  inputError: { borderColor: 'red' },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
});

export default DynamicForm;