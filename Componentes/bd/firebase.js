import Constants from 'expo-constants';
import { initializeApp } from "firebase/app";
import { getAnalytics , isSupported} from "firebase/analytics";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: Constants.expoConfig.extra.firebaseApiKey,
  authDomain: Constants.expoConfig.extra.firebaseAuthDomain,
  projectId: Constants.expoConfig.extra.firebaseProjectId ,
  storageBucket: Constants.expoConfig.extra.firebaseStorageBuckt,
  messagingSenderId: Constants.expoConfig.extra.firebaseMassagingSenderId,
  appId: Constants.expoConfig.extra.firebaseAppId,
  measurementId: Constants.expoConfig.extra.firebaseMeasurementId
};


const app = initializeApp(firebaseConfig);
let analytics = null;

const initAnalytics = async () => {
  if (await isSupported()) {
    analytics = getAnalytics(app);
  }else{
    console.log("Analytics no es compatible con este dispositivo.");
  }
};

initAnalytics();
// Exportar los servicios 
export const auth = getAuth(app);
export const db = getFirestore(app); // nombre de mi base de datos , usarla para guardar y jalar cosas ojoo piojo
export { analytics };

export default app;