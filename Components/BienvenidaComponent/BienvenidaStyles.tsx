import {StyleSheet} from 'react-native';

/* -->textAlign<-- centra el texto y ayuda MUCHO
Tratar de NO usar TextJustify*/
const BienvenidaStyle = StyleSheet.create({ 
  text: { 
    color:'#ff00ae',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom:30,
  },
});

export default BienvenidaStyle;