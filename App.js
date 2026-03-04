import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {

  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  function converterTemperatura() {
    const valorCelsius = parseFloat(celsius.replace(',', '.')) || 0;
    const resultado = (valorCelsius * 1.8) + 32;
    setFahrenheit(resultado.toFixed(1));
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Conversor de Temperatura</Text>

      <Text style={styles.label}>Temperatura em Celsius (°C)</Text>
      <TextInput
        placeholder="Ex: 36,5"
        value={celsius}
        onChangeText={setCelsius}
        keyboardType="decimal-pad"
        style={styles.input}
      />

      {/* Botão horizontal */}
      <View style={styles.botaoContainer}>
        <Button
          title="Converter"
          color="#007bff"
          onPress={converterTemperatura}
        />
      </View>

      <Text style={styles.resultado}>
        Temperatura em Fahrenheit (°F)
      </Text>

      <Text style={styles.valor}>
        {fahrenheit ? `${fahrenheit} °F` : '0.0 °F'}
      </Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    width: 250,
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  botaoContainer: {
    flexDirection: 'row',   // deixa horizontal
    justifyContent: 'center',
    width: 250,
    marginBottom: 20,
  },
  resultado: {
    fontSize: 16,
  },
  valor: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  }
});