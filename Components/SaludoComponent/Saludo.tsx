import React from 'react'; 
import { View, Text} from 'react-native';
import Saludoprops from './SaludoProps';
import styles from './SaludoStyles';


const Saludo: React.FC<Saludoprops> = ({nombre = "Augusto"}) => { 
  return(
    <View>
      <Text style={styles.clase}>¡Hola {nombre} Querido!</Text>
    </View>
  );
}

export default Saludo;