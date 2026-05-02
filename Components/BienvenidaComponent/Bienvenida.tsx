import React from 'react'; 
import { View, Text} from 'react-native';
import BienvenidaProps from './BienvenidaProps';



const Bienvenida: React.FC<BienvenidaProps> = ({nombre = 'Raul'}) => { 
  return(
    <View>
      <Text>¡Hola! ¡Esta es mi Primera Pantalla, {nombre}!</Text>
    </View>
  );
}

export default Bienvenida;