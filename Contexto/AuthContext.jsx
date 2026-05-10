import React, { createContext, useContext, useState, useEffect, Alert } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, onSnapshot , writeBatch, increment, setDoc, serverTimestamp, arrayUnion} from 'firebase/firestore';
import { auth, db } from '../Componentes/bd/firebase';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null); // Datos completos del usuario
  const [loading, setLoading] = useState(true);


  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    setLoading(true);
    if (user) {
      setUser(user);
      //console.log('Se encontro data: ', user.displayName)
      // --> OBTENER el DNI directamente de Auth (CERO consultas)
      const userDni = user.displayName; // El DNI está guardado aquí

      if (userDni ) {
        // --> BUSCAR directo por ID del documento 
        const userDocRef = doc(db, 'users', userDni);
        const unsubscribeUser = onSnapshot(userDocRef, (doc) => {
          if (doc.exists()) {
            setUserData(doc.data());
          }
          console.log(doc.data(), '-----------> ', doc.data().rol);
          setLoading(false);
        });
        
        return () => unsubscribeUser();
      } else {
        console.log('No se encontró DNI en el perfil de Auth  ', userDni );
        setLoading(false);
      }
      
    } else {
      console.log('error al guardar data todo null')
      setUser(null);
      setUserData(null);
      setLoading(false);
    }
  });

  return unsubscribe;
}, []);


  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      Alert.alert('Error', 'No se pudo cerrar sesión.');
    }
  };


  const cargarDatos = async ({coleccion, documento, data, nom_club}) => {
    try {
      const batch = writeBatch(db);
      const statsRef = doc(db, coleccion, '_stats');
      const clubsRef = doc(db, coleccion, 'clubs')
      data.forEach((atleta, index) => {
      
      const idDocumento = `${documento}${index}`;//formato pais_club_numero
      const docRef = doc(db, coleccion, idDocumento);

      // Agregamos la operación de set al batch para cargar los datos 
      batch.set(docRef, {
        ...atleta,
        posicionArreglo: index,
        tipoRegistro: index === 0 ? 'encargado' : 'atleta', // El 0 es el encargado
        fechaCarga: serverTimestamp(),
      });
    });
    
    
    const incrementoAtletas = data.length > 1 ? data.length - 1 : 0;
    
     batch.set(statsRef, {
      total_clubs: increment(1),
      total_atletas: increment(incrementoAtletas),
      ultimaActualizacion: serverTimestamp()
    }, { merge: true });
    
    const nuevo_club= {
          cantidad_miembros: incrementoAtletas,
          encargado : data[0],
          fecha_inscripcion: new Date(),
          nombre_club: nom_club
    }
    batch.set( clubsRef, {
      clubs_competidores: arrayUnion(nuevo_club)
    }, { merge: true }  );

    await batch.commit();

    console.log('Cargando datos en Firestore:',  coleccion, documento, data );
    
    } catch (error) {
      console.error('Error al cargar datos:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos.');
    }
  }

  const recolectarData= async(nombreCol, cantidad, documentos)=>{
    
  }
  const value = {
    user,
    userData,
    loading,
    logout,
    cargarDatos,
    userRole: userData?.rol || 'federado' // Rol por defecto
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};