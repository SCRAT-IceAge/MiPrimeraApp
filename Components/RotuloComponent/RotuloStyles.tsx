import {StyleSheet} from 'react-native';

/* -->textAlign<-- centra el texto y ayuda MUCHO
Tratar de NO usar TextJustify*/
const styles = StyleSheet.create({ 
  clase: { 
    color:'red',
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ejercicio:{
    color:'white',
    fontSize: 30 ,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  } 
});

export default styles;