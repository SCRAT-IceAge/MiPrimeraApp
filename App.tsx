import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native';
import Bienvenida from  './Components/BienvenidaComponent/Bienvenida'
import Saludo from      './Components/SaludoComponent/Saludo'
import Rotulo from      './Components/RotuloComponent/Rotulo'
import {Image} from     'react-native';       


/*aca edad va como objeto, en Bienvenida va como numero*/
const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <Rotulo/>
      <Saludo/>
      <Bienvenida edad = {45}/>
      <Bienvenida nombre = "Negro"/>
      <Image source={{ uri: 'https://picsum.photos/200' }}
      style={{ width: 200, height: 200 }} 
      />
    </View> 
  ); 
};

const styles = StyleSheet.create({ 
  container: { 
    flex: 1, 
    justifyContent: 'center',  
    alignItems: 'center', 
    backgroundColor: 'lightblue',
  }, 
});

export default App; 
