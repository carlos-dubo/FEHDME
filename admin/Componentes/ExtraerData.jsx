import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as XLSX from 'xlsx';
import { FileUp, FileSpreadsheet } from 'lucide-react-native';

const ExtraerData = ({ onData }) => {
  const [atletaData, setAtletaData] = useState([]);
  const [fileName, setFileName] = useState("");

  const handleFileUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 
          'application/vnd.ms-excel'
        ],
      });

      if (result.canceled) return;

      const file = result.assets[0];
      setFileName(file.name);

      // En Web, el archivo viene en la propiedad 'file' del asset
      const actualFile = file.file; 
      const reader = new FileReader();

      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        // Tomamos la primera hoja
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        /* 
           ESTA ES LA CLAVE: 
           sheet_to_json sin argumentos extra detecta la primera fila como headers
           y devuelve un ARREGLO de OBJETOS directamente: [{nombre: '...', ...}]
        */
        const arrayDeObjetos = XLSX.utils.sheet_to_json(worksheet);

        setAtletaData(arrayDeObjetos);
        onData(arrayDeObjetos);
        
        Alert.alert("Éxito", `Se han procesado ${arrayDeObjetos.length} filas.`);
      };

      reader.readAsArrayBuffer(actualFile);

    } catch (err) {
      console.error(err);
      Alert.alert("Error", "No se pudo leer el archivo Excel.");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.uploadBtn} onPress={handleFileUpload}>
        <FileUp color="white" size={24} />
        <Text style={styles.btnText}>Seleccionar Excel</Text>
      </TouchableOpacity>

      {fileName ? (
        <View style={styles.fileCard}>
          <FileSpreadsheet color="#1D6F42" size={20} />
          <Text style={styles.fileName}>{fileName}</Text>
          <Text style={styles.countText}>{atletaData.length} registros encontrados</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    margin: 10,
    elevation: 3,
  },
  uploadBtn: {
    flexDirection: 'row',
    backgroundColor: '#1D6F42',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    gap: 10,
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  fileCard: {
    marginTop: 15,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    width: '100%',
  },
  fileName: {
    fontSize: 14,
    color: '#333',
    marginTop: 5,
    fontWeight: '500',
  },
  countText: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  }
});

export default ExtraerData;