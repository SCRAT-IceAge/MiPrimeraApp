import React from 'react'; 
import { View, Text, StyleSheet} from 'react-native';
import Bienvenida from  './Components/BienvenidaComponent/Bienvenida'
import Saludo from      './Components/SaludoComponent/Saludo'
import Rotulo from      './Components/RotuloComponent/Rotulo'
//import {Image} from     'react-native';       
import Imagen from     './Components/ImageComponent/Imagen';       


/*aca edad va como objeto, en Bienvenida va como numero*/
const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <View style={styles.borde}><Rotulo/></View>
      <View style={styles.borde}><Saludo/></View>
      <View style={styles.borde}><Bienvenida edad = {45}/></View>
      <View style={styles.borde}><Bienvenida nombre = "Negro"/></View>
      <View style={styles.borde}><Imagen/></View>
    </View> 
  ); 
};

const styles = StyleSheet.create({ 
  container: { 
    flex: 1, 
    justifyContent: 'center',  
    alignItems: 'center', 
    backgroundColor: 'lightgreen',
    borderWidth: 8,
  },
  borde:{
    borderWidth: 10,
    borderColor: 'blue',
    borderStyle: 'solid',
    borderRadius:40,
  },

});

export default App; 
