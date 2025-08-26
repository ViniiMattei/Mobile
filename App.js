import { StatusBar } from 'expo-status-bar';
import { useInsertionEffect } from 'react';
import { StyleSheet, Text, View, Button, Image, ScrollView, TextInput, Alert } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
      <Image style={styles.log} source={{uri:'https://santacruz.br/wp-content/uploads/2024/08/logo-slogan-white.png'}}></Image>
      <Text style={styles.text}>Login</Text>
      <TextInput placeholder='Insira seu login' ></TextInput>
      <Text style={styles.text}>Senha</Text>
      <TextInput secureTextEntry={true} placeholder='Insira sua senha' ></TextInput>
      <Button onPress={() => Alert.alert()} color = "#ff457d" style={styles.btn} title='Entrar'></Button>
      <StatusBar style="auto" />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color:'#000',
    fontFamily: 'Helvetica',
    fontSize: 20,
    margin: 5
  },
  btn: {
    margin:5
  }, 
  logo: {
width:250,
height: 150

  }

})