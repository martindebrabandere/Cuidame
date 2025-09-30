import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert, Animated } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useState, useCallback, useRef, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

function SplashScreenComponent({ onFinish }: { onFinish: () => void }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      onFinish();
    }, 2500);
  }, []);

  return (
    <View style={splashStyles.container}>
      <Animated.View style={[splashStyles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <Text style={splashStyles.icon}>💊</Text>
        <Text style={splashStyles.title}>Cuidame</Text>
        <Text style={splashStyles.subtitle}>Tu asistente de medicamentos</Text>
      </Animated.View>
    </View>
  );
}

export default function Index() {
  const router = useRouter();
  const [medicamentos, setMedicamentos] = useState([]);
  const [mostrarSplash, setMostrarSplash] = useState(true);

  const cargarMedicamentos = async () => {
    const datos = await AsyncStorage.getItem('medicamentos');
    setMedicamentos(datos ? JSON.parse(datos) : []);
  };

  const eliminarMedicamento = async (id: number) => {
    const datos = await AsyncStorage.getItem('medicamentos');
    const lista = datos ? JSON.parse(datos) : [];
    const nuevaLista = lista.filter((med: any) => med.id !== id);
    await AsyncStorage.setItem('medicamentos', JSON.stringify(nuevaLista));
    cargarMedicamentos();
  };

  useFocusEffect(
    useCallback(() => {
      cargarMedicamentos();
    }, [])
  );

  if (mostrarSplash) {
    return <SplashScreenComponent onFinish={() => setMostrarSplash(false)} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cuidame</Text>
      <Text style={styles.subtitle}>Mis Medicamentos</Text>
      
      <FlatList
        data={medicamentos}
        keyExtractor={(item: any) => String(item.id)}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.nombre}</Text>
              <Text style={styles.cardDosis}>{item.dosis}</Text>
              <Text style={styles.cardHora}>⏰ {item.frecuencia}</Text>
              <Text style={styles.cardDias}>📅 Duración: {item.duracion}</Text>
              
              <TouchableOpacity 
                style={styles.tomarButton}
                onPress={() => Alert.alert('✅ Registrado', `Tomaste ${item.nombre}`)}
              >
                <Text style={styles.tomarText}>✓ Ya lo tomé</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => eliminarMedicamento(item.id)}
            >
              <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No hay medicamentos agregados</Text>}
      />
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push('/screens/AddMedicine')}
      >
        <Text style={styles.buttonText}>+ Agregar Medicamento</Text>
      </TouchableOpacity>
    </View>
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
    fontSize: 40,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    marginBottom: 20,
    color: '#333',
  },
  card: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  cardDosis: {
    fontSize: 18,
    color: '#666',
  },
  cardHora: {
    fontSize: 18,
    color: '#4A90E2',
    marginTop: 5,
  },
  cardDias: {
    fontSize: 16,
    color: '#666',
    marginTop: 3,
  },
  tomarButton: {
    backgroundColor: '#5CB85C',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  tomarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 10,
    justifyContent: 'center',
  },
  deleteText: {
    fontSize: 24,
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    marginTop: 50,
    fontSize: 18,
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
});

const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  icon: {
    fontSize: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    opacity: 0.9,
  },
});