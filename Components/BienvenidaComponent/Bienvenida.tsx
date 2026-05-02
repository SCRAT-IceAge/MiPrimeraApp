import React from 'react'; 
import { View, Text} from 'react-native';
import BienvenidaProps from './BienvenidaProps';
import BienvenidaStyle from './BienvenidaStyles'

//aca edad va con numero, em el "main" va como objeto
const Bienvenida: React.FC<BienvenidaProps> = ({nombre = 'Raul', edad = 30}) => { 
  return(
    <View>
      <Text style={BienvenidaStyle.text}>¡Bienvenido a 1ra Pantalla, {nombre}! tiene {edad} anios</Text>
    </View>
  );
};

export default Bienvenida;