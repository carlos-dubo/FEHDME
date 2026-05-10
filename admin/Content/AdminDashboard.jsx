import React,{useState} from 'react';
import { View, Text, StyleSheet, TextInput} from 'react-native';
import { Picker } from '@react-native-picker/picker';
//----------------------Componentes-------------------------------
import ReusableTable from '../../Componentes/Tabla';
import Modal from '../../Componentes/Modal';
import Navegador from '../../Componentes/Navegador';
import ExtraerData from '../Componentes/ExtraerData';
import Boton from '../../Componentes/Boton';
import { collection } from 'firebase/firestore';
//________________________________________________________________
//----------------------Contexto-------------------------------
import { useAuth } from '../../Contexto/AuthContext';
//_______________________________________________________________

const AdminDashboard = () => {
  const { cargarDatos } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);
  const [modificar, setModificar] = useState({});
  const [enviar, setEnviar] = useState(false)
  const [atletas, setAtletas] = useState([])
  const opcionesPaises = ['México', 'España', 'Argentina', 'Colombia', 'Chile', 'Perú', 'Venezuela', 'Ecuador'];
  const [loading, setLoading] = useState(false);
  const [coleccion, setColeccion] = useState({
    nombre_pais: '',
    nombre_club: '',
    nombre_encargado:''
   })

  const etapa2  = [
    {
      key: 'nombre_atleta',
      label: 'Nombre del Atleta',
      isTouchable: true // Queremos que al tocar el nombre abra el perfil
    },
    {
      key: 'nacionalidad',
      label: 'Nacionalidad',
      isTouchable: false // Solo lectura
    },
    {
      key: 'categoria',
      label: 'Categoría',
      isTouchable: false // Solo lectura
    },
    {
      key: 'peso',
      label: 'Peso',
      isTouchable: false // Solo lectura
    },
    {
      key: 'genero',
      label: 'Género',
      isTouchable: false // Solo lectura
    },
    {
      key: 'edad',
      label: 'Edad',
      isTouchable: false // Solo lectura
    },
    {
      key: 'cinturon',
      label: 'Cinturón',
      isTouchable: false // Solo lectura
    },
    {
      key: 'tipo_sangre',
      label: 'Tipo de Sangre',
      isTouchable: false // Solo lectura
    },
    {
      key: 'tel_encargado',
      label: 'Teléfono del Encargado',
      isTouchable: false // Solo lectura
    },
    {
      key: 'tel_padres',
      label: 'Teléfono de los Padres',
      isTouchable: false // Solo lectura
    }
  ]



  const manejarCambioObjeto = (nuevoObjeto, nuevaPosicion) => {
    console.log('Objeto cambiado:', nuevoObjeto, 'en posición:', nuevaPosicion);
};

  const EnviarData = async (data, indice) => {
    //console.log('Datos a enviar al componente padre:', data);
    //console.log('Índice del objeto editado:', indice);
   /**
    *  let claves = []
    let enviarData = {}
    Object.entries(data[indice]).map(([clave, valor])=>{
      claves.push(clave)
      enviarData[clave] = []
    })  

    data.map((val, cla)=>{
      Object.entries(val).map(([clave, valor])=>{
        if(claves.includes(clave)){
          enviarData[clave].push(valor)
        }
      })
    })
    */
    try{
      //await modificarCampos('Psicologo/test_principal_personalidad', enviarData)
      //console.log('Claves encontradas: ', claves, enviarData)
       alert('Datos enviados de manera Exitosa. ');
       console.log('Datos enviados al backend:', data);
    }catch(error){
      //console.error('Error al enviar datos:', error);
      alert('Error al enviar datos. Por favor, inténtalo de nuevo o llame al 3322-1234 para asistencia.');
    }
   
    setEnviar(false)
    setModalVisible(false)
  }

  const MostrarData = (data) => {
    console.log('Datos a mostrar:', data);
    setAtletas(data);
  }

  const CrearColeccion = async ()=>{
    if(!coleccion.nombre_club || !coleccion.nombre_pais || !coleccion.nombre_encargado){
      alert('Por favor, complete todos los campos antes de guardar. Incluyendo los de arriba');
      return;
    }
    const col = coleccion.nombre_pais.toLowerCase()
    const codigo = coleccion.nombre_pais.toLowerCase()+'_'+coleccion.nombre_club.toLowerCase()+'_'
    console.log('Coleccion a crear:', col);
    console.log('atletas a crear:', codigo);
    try {
      await cargarDatos({
        coleccion: col,
        documento: codigo,
        data: atletas,
        nom_club:coleccion.nombre_club.toLowerCase()
      });
      alert('Colección creada exitosamente.');
    } catch (error) {
      console.error('Error al crear la colección:', error);
      alert('Error al crear la colección. Por favor, inténtalo de nuevo o llame al 3322-1234 para asistencia.');
    }
  }
  return (
    <View style={styles.conten}>
    <ExtraerData onData={MostrarData} />
      <View style={styles.buttonContainer}>
        <Text style={styles.label}>{'Nombre del Equipo'}</Text>
      <TextInput
        style={styles.input}
        value={coleccion.nombre_club}
        onChangeText={(texto) => setColeccion({...coleccion, nombre_club: texto})}
        placeholder={`Ingrese algún texto`}
        numberOfLines={4}
      />
      <Text style={styles.label}>{'Nombre del Encargado'}</Text>
      <TextInput
        style={styles.input}
        value={coleccion.nombre_encargado}
        onChangeText={(texto) => setColeccion({...coleccion, nombre_encargado: texto})}
        placeholder={`Ingrese algún texto`}
        numberOfLines={4}
      />
     
      
      </View>

      <View>
        <View style={[ {flex: 0.5 , alignItems: 'center', paddingVertical: 40, justifyContent: 'center'}]}>
              <Text style={styles.label}>Pais al que representan</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={coleccion.nombre_pais}
                  onValueChange={(itemValue) => setColeccion({...coleccion, nombre_pais: itemValue})}
                  style={styles.picker}
                  enabled={!loading}
                >
                  <Picker.Item label="Seleccione una opción" value="" />
                  {opcionesPaises.map(opcion => (
                    <Picker.Item key={opcion} label={opcion} value={opcion} />
                  ))}
                </Picker>
              </View>
            </View>
      </View>
       
      
      
      <ReusableTable 
        data={atletas}
        columns={etapa2}
        onRowPress={(item, key) => {
          if (key === 'nombre_atleta') {
            setModificar(item)
            setModalVisible(true);
          }
        }}
      />
      <Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Informacion del Atleta"
      >
         <Navegador
          arreglo={atletas}
          objetoActual={modificar}
          onChangeObjeto={manejarCambioObjeto}
          onClose={() => setModalVisible(false)}
          onEnviar={EnviarData}
        />
      </Modal>
      
      {atletas.length > 0 && 
        <View style={styles.buttonContainer}>
          <Boton nombre="Guardar"
            color="#28a745"
            onClick={() => CrearColeccion()}
          />
          <Boton nombre="Cancelar"
            color="#e74c3c" onClick={() => setAtletas([])} />
        </View>
      }  
    </View>
  );
};

const styles = StyleSheet.create({
  conten:{
      flex: 1,
      paddingBlockEnd: '50%'
      
    },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 15,
    marginTop: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#030303',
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
  })

export default AdminDashboard;

/**
 *  <NavegadorFormulario
          arreglo={segmentos[1]}
          objetoActual={modificar}
          onChangeObjeto={manejarCambioObjeto}
          onClose={() => setModalVisible(false)}
          onEnviar={EnviarData}
        />

 */