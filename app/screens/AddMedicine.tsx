import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddMedicine() {
  const [nombre, setNombre] = useState('');
  const [dosis, setDosis] = useState('');
  const [frecuencia, setFrecuencia] = useState('');
  const [duracion, setDuracion] = useState('');
  const [indefinido, setIndefinido] = useState(false);
  const router = useRouter();

  const frecuencias = ['Cada 4 horas', 'Cada 6 horas', 'Cada 8 horas', 'Cada 12 horas', 'Una vez al día'];

  const guardarMedicamento = async () => {
    if (!nombre || !dosis || !frecuencia || (!duracion && !indefinido)) {
      Alert.alert('Error', 'Por favor completá todos los campos');
      return;
    }
    
    const medicamento = { 
      id: Date.now(), 
      nombre, 
      dosis: `${dosis} unidades`,
      frecuencia,
      duracion: indefinido ? 'Indefinido' : `${duracion} días`,
    };
    
    const medicamentos = await AsyncStorage.getItem('medicamentos');
    const lista = medicamentos ? JSON.parse(medicamentos) : [];
    lista.push(medicamento);
    await AsyncStorage.setItem('medicamentos', JSON.stringify(lista));
    
    Alert.alert('Éxito', 'Medicamento guardado');
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Agregar Medicamento</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Nombre del medicamento"
        value={nombre}
        onChangeText={setNombre}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Dosis (cantidad de pastillas/gotas)"
        value={dosis}
        onChangeText={setDosis}
        keyboardType="numeric"
      />
      <Text style={styles.unidadLabel}>unidades por toma</Text>

      <Text style={styles.label}>Frecuencia:</Text>
      <View style={styles.opcionesContainer}>
        {frecuencias.map(frec => (
          <TouchableOpacity
            key={frec}
            style={[
              styles.opcionButton,
              frecuencia === frec && styles.opcionSeleccionada
            ]}
            onPress={() => setFrecuencia(frec)}
          >
            <Text style={[
              styles.opcionTexto,
              frecuencia === frec && styles.opcionTextoSeleccionado
            ]}>{frec}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Duración del tratamiento:</Text>
      
      <TouchableOpacity
        style={[styles.checkboxContainer, indefinido && styles.checkboxActivo]}
        onPress={() => {
          setIndefinido(!indefinido);
          if (!indefinido) setDuracion('');
        }}
      >
        <Text style={styles.checkbox}>{indefinido ? '☑' : '☐'}</Text>
        <Text style={styles.checkboxTexto}>Tratamiento indefinido</Text>
      </TouchableOpacity>

      {!indefinido && (
        <TextInput
          style={styles.input}
          placeholder="Cantidad de días"
          value={duracion}
          onChangeText={setDuracion}
          keyboardType="numeric"
        />
      )}
      
      <TouchableOpacity style={styles.button} onPress={guardarMedicamento}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  unidadLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: -10,
    marginBottom: 15,
    marginLeft: 5,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 10,
  },
  opcionesContainer: {
    marginBottom: 20,
  },
  opcionButton: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
    alignItems: 'center',
  },
  opcionSeleccionada: {
    backgroundColor: '#4A90E2',
    borderColor: '#4A90E2',
  },
  opcionTexto: {
    fontSize: 16,
    color: '#333',
  },
  opcionTextoSeleccionado: {
    color: '#fff',
    fontWeight: 'bold',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
  },
  checkboxActivo: {
    backgroundColor: '#E8F5E9',
    borderColor: '#5CB85C',
  },
  checkbox: {
    fontSize: 24,
    marginRight: 10,
  },
  checkboxTexto: {
    fontSize: 16,
  },
 button: {
  backgroundColor: '#4A90E2',
  padding: 15,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 20,
  marginBottom: 90,
},
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});