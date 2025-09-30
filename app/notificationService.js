import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function solicitarPermisos() {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function programarNotificacion(medicamento) {
  const [hora, minutos] = medicamento.hora.split(':');
  
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '💊 Recordatorio de medicamento',
      body: `Es hora de tomar: ${medicamento.nombre} - ${medicamento.dosis}`,
      sound: true,
    },
    trigger: {
      hour: parseInt(hora),
      minute: parseInt(minutos),
      repeats: true,
    },
  });
}