import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FormularioDinamico from '../Componentes/Formulario_Editor';
import Boton from './Boton';
const NavegadorFormulario = ({ arreglo, objetoActual, onChangeObjeto, onClose , onEnviar}) => {
  const [indiceActual, setIndiceActual] = useState(null);
  const [objetoEditando, setObjetoEditando] = useState(null);
  const [enviar, setEnviar] = useState(false)
  // Buscar la posición inicial del objeto
  useEffect(() => {
    if (arreglo && objetoActual) {
      const posicion = encontrarPosicion(arreglo, objetoActual);
      setIndiceActual(posicion);
      setObjetoEditando(posicion !== null ? { ...arreglo[posicion] } : null);
    }
  }, [arreglo, objetoActual]);

  // Función para encontrar la posición comparando todas las propiedades
  const encontrarPosicion = (arr, obj) => {
    return arr.findIndex(item => {
      // Comparar todas las propiedades del objeto
      const keys1 = Object.keys(obj);
      const keys2 = Object.keys(item);
      
      if (keys1.length !== keys2.length) return false;
      
      return keys1.every(key => 
        item.hasOwnProperty(key) && item[key] === obj[key]
      );
    });
  };

  // Navegar a una posición específica
  const navegarA = (nuevaPosicion) => {
    if (nuevaPosicion >= 0 && nuevaPosicion < arreglo.length) {
      setIndiceActual(nuevaPosicion);
      setObjetoEditando({ ...arreglo[nuevaPosicion] });
      
      // Notificar al padre sobre el cambio de objeto
      if (onChangeObjeto) {
        onChangeObjeto(arreglo, nuevaPosicion);
      }
    }
  };

  // Actualizar el objeto actual
  const actualizarObjeto = (clave, valor) => {
    setEnviar(true)
    const objetoActualizado = { ...objetoEditando, [clave]: valor };
    setObjetoEditando(objetoActualizado);
    
    // Actualizar el arreglo original
    if (indiceActual !== null && arreglo[indiceActual]) {
      arreglo[indiceActual] = objetoActualizado;
    }
  };

  if (indiceActual === null || !objetoEditando) {
    return (
      <View style={styles.centrado}>
        <Text>No se encontró el objeto en el arreglo</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Barra de navegación */}
      <View style={styles.barraNavegacion}>
        <TouchableOpacity 
          style={[styles.boton, indiceActual === 0 && styles.botonDeshabilitado]}
          onPress={() => navegarA(indiceActual - 1)}
          disabled={indiceActual === 0}
        >
          <Text style={styles.textoBoton}>◀ Anterior</Text>
        </TouchableOpacity>

        <Text style={styles.indicador}>
          Elemento {indiceActual + 1} de {arreglo.length}
        </Text>

        <TouchableOpacity 
          style={[styles.boton, indiceActual === arreglo.length - 1 && styles.botonDeshabilitado]}
          onPress={() => navegarA(indiceActual + 1)}
          disabled={indiceActual === arreglo.length - 1}
        >
          <Text style={styles.textoBoton}>Siguiente ▶</Text>
        </TouchableOpacity>
      </View>

      {/*----------------- Formulario ---------------------------- */}
      <FormularioDinamico 
        objeto={objetoEditando} 
        onChange={actualizarObjeto} 
      />

                {enviar &&
                <View style={styles.buttonContainer}>
                  <Boton nombre="Guardar"
                    color="#28a745"
                    onClick={() => onEnviar && onEnviar(arreglo, indiceActual)}
                  />
                  <Boton nombre="Cancelar"
                    color="#e74c3c" onClick={() => {onClose && onClose(false)} } />
                </View>
                }
    </View>
  );
};

const styles = StyleSheet.create({
        buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 15,
    marginTop: 20,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  barraNavegacion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  boton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  botonDeshabilitado: {
    backgroundColor: '#ccc',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
  },
  indicador: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default NavegadorFormulario;