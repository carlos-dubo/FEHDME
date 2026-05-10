import React, { useState } from 'react';
import {View,Text,TextInput,StyleSheet,TouchableOpacity,
Alert,
  ScrollView,
  Platform
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from "@react-navigation/native";
import { auth, db } from '../bd/firebase';
import { updateProfile, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const RegistroUsuario = ({ registroSchema, collectionName }) => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [tipoSangre, setTipoSangre] = useState('');
  const opcionesTipoSangre = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleInputChange = (campo, value) => {
    setFormData({ ...formData, [campo]: value });
    if (errors[campo]) {
      setErrors({ ...errors, [campo]: false });
    }
  };

  // Validación de campos
  const validarCampos = () => {
    const nuevosErrores = {};
    
    // Validar cada campo según su tipo
    for (const campo of registroSchema) {
      const valor = formData[campo.campo];
      
      if (campo.obligatorio && (!valor || valor.toString().trim() === '')) {
        nuevosErrores[campo.campo] = `${campo.nombre} es obligatorio`;
        continue;
      }
      
      if (valor && valor.toString().trim() !== '') {
        // Validaciones específicas por tipo
        if (campo.tipoDato === 'email') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(valor)) {
            nuevosErrores[campo.campo] = 'Correo electrónico inválido';
          }
        }
        
        if (campo.tipoDato === 'telefono') {
          const soloNumeros = valor.toString().replace(/[^0-9]/g, '');
          if (soloNumeros.length < 6 || soloNumeros.length > 18) {
            nuevosErrores[campo.campo] = 'Teléfono debe tener entre 6 y 18 dígitos';
          }
        }
        
        if (campo.tipoDato === 'numerico') {
          if (!/^\d+$/.test(valor.toString())) {
            nuevosErrores[campo.campo] = `${campo.nombre} debe contener solo números`;
          }
        }
        
        if (campo.campo === 'password') {
          if (valor.length < 6) {
            nuevosErrores[campo.campo] = 'La contraseña debe tener mínimo 6 caracteres';
          }
        }
        
        if (campo.campo === 'confirmPassword') {
          if (valor !== formData.password) {
            nuevosErrores[campo.campo] = 'Las contraseñas no coinciden';
          }
        }
      }
    }
    
    // Validar fecha
    const dia = parseInt(formData.dia);
    const mes = parseInt(formData.mes);
    const año = parseInt(formData.año);
    
    if (isNaN(dia) || dia < 1 || dia > 31) {
      nuevosErrores.dia = 'Día inválido (1-31)';
    }
    if (isNaN(mes) || mes < 1 || mes > 12) {
      nuevosErrores.mes = 'Mes inválido (1-12)';
    }
    if (isNaN(año) || año < 1900 || año > 2026) {
      nuevosErrores.año = 'Año inválido (1900-2026)';
    }
    
    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };
  
  // Formatear fecha para guardar
  const formatearFecha = () => {
    const dia = formData.dia?.toString().padStart(2, '0');
    const mes = formData.mes?.toString().padStart(2, '0');
    const año = formData.año;
    return `${dia}/${mes}/${año}`;
  };
  
  // Mostrar resumen en Alert
  const mostrarResumen = () => {
    const fechaNacimiento = formatearFecha();
 
    const mensaje = `
📋 REVISAR DATOS
─────────────────
Nombre: ${formData.nombre || '(no informado)'}
Apellidos: ${formData.apellidos || '(no informado)'}
Fecha nac: ${fechaNacimiento}
DNI: ${formData.dni || '(no informado)'}
Pasaporte: ${formData.pasaporte || '(no informado)'}
Teléfono: ${formData.telefono || '(no informado)'}
Tipo sangre: ${tipoSangre || '(no informado)'}
Federado: ${formData.numFederado || '(no informado)'}
Email: ${formData.email || '(no informado)'}
Nacionalidad: ${formData.nacionalidad || '(no informado)'}
País residencia: ${formData.paisResidencia || '(no informado)'}
Dirección: ${formData.direccion || '(no informado)'}
─────────────────
¿Los datos son correctos?
    `;

     if(Platform.OS === 'web') {
      const confirmado = window.confirm(mensaje); 
      if (confirmado){
        handleRegistroCompleto();
      }

    }else{
      Alert.alert(
      "Confirmar Registro",
      mensaje,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Confirmar", onPress: handleRegistroCompleto }
      ]
    );
    }
    
  };
  
  // Registro completo en Firebase
  const handleRegistroCompleto = async () => {
    if (!validarCampos()) {
      Alert.alert('Error', 'Por favor corrige los errores en el formulario');
      return;
    }
   
    setLoading(true);
    
    try {
      // 1. Crear usuario en Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;
      
      // 2. Preparar datos para Firestore
      const fechaFormateada = formatearFecha();
      const datosFirestore = {
        nombre: formData.nombre,
        apellidos: formData.apellidos,
        fechaNacimiento: fechaFormateada,
        dni: formData.dni,
        pasaporte: formData.pasaporte || null,
        telefono: formData.telefono,
        tipoSangre: tipoSangre || null,
        numFederado: formData.numFederado || null,
        email: formData.email,
        nacionalidad: formData.nacionalidad,
        paisResidencia: formData.paisResidencia,
        direccion: formData.direccion || null,
        rol: 'user', // ← Rol por defecto
        userId: user.uid,
        createdAt: new Date(),
      };
      
      // 3. Guardar en Firestore usando DNI como ID del documento
      //console.log('-------------dni del documento -----> ', formData.dni);
      const usuarioRef = doc(db, 'users', formData.dni);
      await setDoc(usuarioRef, datosFirestore);
      await updateProfile(user, { displayName: formData.dni });
      
     
      if(Platform.OS === 'web') {
      alert('Registro confirmado. Procediendo a crear cuenta...');
    }else{
       Alert.alert('Éxito', 'Usuario registrado correctamente');
    }
    
      setLoading(false);
      //navigation.navigate('Details'); // Navegar a la pantalla de detalles después del registro
    } catch (error) {
      console.error('Error en registro:', error);
      if(Platform.OS === 'web') {
      alert('Hubo un error comuniquese al: +504 8933-8843');
    }
      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('Error', 'El correo electrónico ya está registrado');
      } else if (error.code === 'auth/weak-password') {
        Alert.alert('Error', 'La contraseña es demasiado débil');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Error', 'El correo electrónico no es válido');
      } else {
        Alert.alert('Error', 'Ocurrió un error al registrar el usuario');
      }
    } finally {
      setLoading(false);
    }
  };
  
  const handleSubmit = () => {
    if (validarCampos()) {
      mostrarResumen();
    } else {
      Alert.alert('Error', 'Por favor completa todos los campos obligatorios correctamente');
    }
  };
  
  // Renderizar campo según tipo
  const renderizarCampo = (item) => {
    const valor = formData[item.campo] || '';
    const tieneError = errors[item.campo];
    
    // Caso especial: fecha (se maneja aparte)
    if (item.campo === 'dia' || item.campo === 'mes' || item.campo === 'año') {
      return null; // Se renderizan juntos en el componente
    }
    
    return (
      <View key={item.campo} style={styles.fieldContainer}>
        <Text style={styles.label}>
          {item.nombre} {item.obligatorio && <Text style={{ color: 'red' }}>*</Text>}
        </Text>
        <TextInput
          style={[styles.input, tieneError && styles.inputError]}
          value={valor}
          onChangeText={(value) => handleInputChange(item.campo, value)}
          placeholder={item.placeholder || `Ingrese ${item.nombre.toLowerCase()}`}
          placeholderTextColor="#999"
          keyboardType={item.tipoTeclado}
          secureTextEntry={item.tipoDato === 'password'}
          editable={!loading}
          autoCapitalize={item.tipoDato === 'email' ? 'none' : 'sentences'}
        />
        {tieneError && typeof tieneError === 'string' && (
          <Text style={styles.errorText}>{tieneError}</Text>
        )}
      </View>
    );
  };
  
  return (
    <View style={styles.container}>
      <BlurView intensity={80} tint="light" style={styles.blurBackground}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.formContainer}>
            <Text style={styles.title}>Registro de Usuario</Text>
            
            {/* Nombre y Apellidos */}
            {registroSchema.filter(f => f.campo === 'nombre' || f.campo === 'apellidos').map(renderizarCampo)}
            
            {/* Fecha de nacimiento (3 campos juntos) */}
            <View style={styles.fechaContainer}>
              <Text style={styles.label}>
                Fecha de Nacimiento <Text style={{ color: 'red' }}>*</Text>
              </Text>
              <View style={styles.fechaRow}>
                <View style={styles.fechaItem}>
                  <TextInput
                    style={[styles.fechaInput, errors.dia && styles.inputError]}
                    placeholder="DD"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={formData.dia || ''}
                    onChangeText={(value) => handleInputChange('dia', value)}
                    maxLength={2}
                    editable={!loading}
                  />
                  {errors.dia && typeof errors.dia === 'string' && (
                    <Text style={styles.errorText}>{errors.dia}</Text>
                  )}
                </View>
                <View style={styles.fechaItem}>
                  <TextInput
                    style={[styles.fechaInput, errors.mes && styles.inputError]}
                    placeholder="MM"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={formData.mes || ''}
                    onChangeText={(value) => handleInputChange('mes', value)}
                    maxLength={2}
                    editable={!loading}
                  />
                  {errors.mes && typeof errors.mes === 'string' && (
                    <Text style={styles.errorText}>{errors.mes}</Text>
                  )}
                </View>
                <View style={styles.fechaItem}>
                  <TextInput
                    style={[styles.fechaInput, errors.año && styles.inputError]}
                    placeholder="AAAA"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={formData.año || ''}
                    onChangeText={(value) => handleInputChange('año', value)}
                    maxLength={4}
                    editable={!loading}
                  />
                  {errors.año && typeof errors.año === 'string' && (
                    <Text style={styles.errorText}>{errors.año}</Text>
                  )}
                </View>
              </View>
            </View>
            
            {/* DNI, Pasaporte, Teléfono, Federado */}
            {registroSchema.filter(f => 
              f.campo === 'dni' || 
              f.campo === 'pasaporte' || 
              f.campo === 'telefono' || 
              f.campo === 'numFederado'
            ).map(renderizarCampo)}
            
            {/* Tipo Sangre (Selector) */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Tipo de Sangre</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={tipoSangre}
                  onValueChange={(itemValue) => setTipoSangre(itemValue)}
                  style={styles.picker}
                  enabled={!loading}
                >
                  <Picker.Item label="Seleccione una opción" value="" />
                  {opcionesTipoSangre.map(opcion => (
                    <Picker.Item key={opcion} label={opcion} value={opcion} />
                  ))}
                </Picker>
              </View>
            </View>
            
            {/* Email, Nacionalidad, País Residencia, Dirección */}
            {registroSchema.filter(f => 
              f.campo === 'email' || 
              f.campo === 'nacionalidad' || 
              f.campo === 'paisResidencia' || 
              f.campo === 'direccion'
            ).map(renderizarCampo)}
            
            {/* Contraseña y Confirmar */}
            {registroSchema.filter(f => 
              f.campo === 'password' || f.campo === 'confirmPassword'
            ).map(renderizarCampo)}
            
            <TouchableOpacity 
              style={[styles.button, styles.buttonPrimary]} 
              onPress={handleSubmit}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Registrando...' : 'Revisar Datos'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => navigation.navigate('login')} 
              style={[styles.button, styles.buttonSecondary]}
              disabled={loading}
            >
              <Text style={styles.buttonTextSecondary}>Volver al Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  blurBackground: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 40,
  },
  formContainer: {
    padding: 24,
    margin: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#333',
  },
  fieldContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: 'red',
    borderWidth: 2,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  fechaContainer: {
    marginBottom: 15,
  },
  fechaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  fechaItem: {
    width: '30%',
  },
  fechaInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#fff',
    textAlign: 'center',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonPrimary: {
    backgroundColor: '#007AFF',
    marginTop: 20,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonTextSecondary: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default RegistroUsuario;