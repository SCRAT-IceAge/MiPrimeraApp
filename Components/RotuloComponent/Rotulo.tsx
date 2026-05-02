import React from 'react'; 
import { View, Text} from 'react-native';
import styles from './RotuloStyles';

const Rotulo: React.FC = ()=>{
  return(
    <View>
      <Text style={styles.clase}>CLASE 2</Text> 
      <Text style={styles.ejercicio}>Ejercicio 2.3.1: Usar PROPS para dar nombre? a FC Bienvenida</Text>    
    </View>
  );
};

export default Rotulo;