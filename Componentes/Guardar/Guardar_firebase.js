import { doc, getDoc,setDoc,writeBatch,serverTimestamp, } from 'firebase/firestore';
import { auth, db } from '../bd/firebase'; 
import { updateProfile,createUserWithEmailAndPassword } from 'firebase/auth';
import { Platform } from 'react-native';

/*
 * Guarda los datos del usuario en Firestore
 * @param {string} userId - ID del usuario de Firebase Auth
 * @param {object} userData - Datos del formulario de registro
 * @returns {Promise<boolean>} - True si se guardó correctamente
 */
const esNavegador = Platform.OS === 'web';
export const guardarUsuarioEnFirestore = async (userId, userData,docuemento) => {
  try {
    // Validar que tenemos DNI (será el ID del documento)
    if (!userData.dni) {
      throw new Error('El DNI es requerido para guardar en Firestore');
    }
    // Usar el DNI como ID del documento
    const documentoId = userData.dni.toString().trim();
    
    // Crear referencia al documento en la colección "Usuarios"
    const usuarioRef = doc(db, docuemento, documentoId);
    const infoRef = doc(db,"ExpedienteNitricionista",userData.dni.toString(),"psicologico","informacion");

    const docRef= ["recetas", "remitencia",  "pruebas"]
    const refTest = ["testPrincipal","test_colores","test_niveles"]
    const aplicaciones = "aplicaciones/referencia"
    const referencia = {cantidad:1}
    //Verificar si ya existe
    const docSnap = await getDoc(usuarioRef); 
    if (docSnap.exists()) {
      // Si existe, lanzamos un error personalizado o retornamos un mensaje
      // Yo prefiero lanzar un error para que el componente de Registro lo capture en su 'catch'
      const errorExistente = new Error(`El número de identidad ${documentoId} ya está registrado. Llame al 111111 para solucionar su problema.`);
      if(esNavegador){
        console.log('===========> error: ', errorExistente) 
        window.alert(`error:${errorExistente}`)
      }
    
      errorExistente.code = 'auth/dni-already-exists'; // Código personalizado
      throw errorExistente;
    }else{
      // 2. Inicializar el Batch
      const batch = writeBatch(db);
    // Preparar los datos para Firestore (excluir contraseñas por seguridad)
      const { contraseña, confirmarContraseña, ...datosSeguros } = userData;
    
    // Datos que se guardarán en Firestore
    const datosFirestore = {
      ...datosSeguros,
      userId: userId, // ID de Firebase Auth
      rol: 'psicologo',
      fechaCreacion: serverTimestamp(), // Fecha de creación
      fechaActualizacion: serverTimestamp() // Fecha de última actualización
    };

    const permisos={
      permiso_tc:false,
      permiso_tn:false,
      permiso_tp:true
    }
    //await setDoc(dbEncuestas,`ExpedienteNitricionista/${userData.dni}/psicologico/informacion`, permisos);
    // Guardar en Firestore
      try {
        await setDoc(usuarioRef, datosFirestore);
        await setDoc(infoRef,permisos)
        // Ciclo para los documentos base (recetas, remitencia, pruebas)
    for (const nombreDoc of docRef) {
      const pathBase = doc(db, "ExpedienteNitricionista", documentoId, "psicologico", nombreDoc);
      
      // Inicializamos el documento base con un campo para que exista
      batch.set(pathBase, { inicializado: true });

      // Si es el documento de "pruebas", creamos la subestructura de tests
      if (nombreDoc === "pruebas") {
        for (const nombreTest of refTest) {
          // Ruta: .../pruebas/testNombre/aplicaciones/referencia
          const refFinal = doc(
            db, 
            "ExpedienteNitricionista", documentoId, 
            "psicologico", "pruebas","personalidad", 
            nombreTest, "aplicaciones", "referencia"
          );
          batch.set(refFinal, referencia);
        }
      }
    }

    // 5. EJECUCIÓN ATÓMICA: Se guarda todo o nada
    await batch.commit();
        //agregarle el nombre del archivo que acabo de agregar como parametro en auth
        if (auth.currentUser) {
      await updateProfile(auth.currentUser, { displayName: documentoId });
    }
    } catch (error) {
      console.log('revisar 97 guardarUsuarioEnFirebase ', error)
    }
   


    console.log('✅ Datos del usuario guardados en Firestore con ID:', documentoId);
    return true;
    }



  } catch (error) {
    console.error('❌ Error al guardar datos en Firestore:', error);
    throw error;
  }
};

/*
 * Valida los datos del formulario antes de guardar
 * @param {object} formData - Datos del formulario
 * @returns {object} - Objeto con {valido: boolean, mensaje: string}
 */
export const validarDatosUsuario = (formData) => {
  const {
    nombre, apellido, email, contraseña, confirmarContraseña, 
    dni, nacionalidad, fecha_de_nacimiento, lugar_de_residencia
  } = formData;

  // Validación de campos obligatorios
  const camposObligatorios = [
    { campo: nombre, mensaje: "El nombre es obligatorio" },
    { campo: apellido, mensaje: "El apellido es obligatorio" },
    { campo: email, mensaje: "El correo electrónico es obligatorio" },
    { campo: contraseña, mensaje: "La contraseña es obligatoria" },
    { campo: confirmarContraseña, mensaje: "Confirmar contraseña es obligatorio" },
    { campo: dni, mensaje: "El DNI es obligatorio" },
    { campo: nacionalidad, mensaje: "su nacionalidad es obligatoria" },
    { campo: fecha_de_nacimiento, mensaje: "La fecha de nacimiento es obligatoria" },
    { campo: lugar_de_residencia, mensaje: "El lugar de residencia es obligatorio" }
  ];

  const campoFaltante = camposObligatorios.find(v => !v.campo || !v.campo.toString().trim());
  if (campoFaltante) {
    return { valido: false, mensaje: campoFaltante.mensaje };
  }

  // Validaciones de formato
  if (contraseña !== confirmarContraseña) {
    return { valido: false, mensaje: "Las contraseñas no coinciden" };
  }

  if (contraseña.length < 6) {
    return { valido: false, mensaje: "La contraseña debe tener al menos 6 caracteres" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valido: false, mensaje: "Por favor ingresa un correo electrónico válido" };
  }

  if (dni && !/^\d+$/.test(dni)) {
    return { valido: false, mensaje: "El DNI debe contener solo números" };
  }

  return { valido: true, mensaje: "Datos válidos" };
};