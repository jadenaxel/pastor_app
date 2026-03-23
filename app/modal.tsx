import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { appText } from '@/components/app-shell';
import { palette } from '@/constants/app-theme';
import { preachers } from '@/constants/mock-data';

export default function ModalScreen() {
  const params = useLocalSearchParams<{ speakerId?: string }>();
  const preacher =
    preachers.find((item) => item.id === params.speakerId) ?? preachers[0];
  const [activityName, setActivityName] = useState('Servicio especial de sabado');
  const [eventDate, setEventDate] = useState('2026-04-18');
  const [churchName, setChurchName] = useState(preacher.church);
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.successCard}>
          <Feather name="check-circle" size={42} color={palette.success} />
          <Text style={styles.successTitle}>Solicitud preparada</Text>
          <Text style={styles.successText}>
            La reserva para {preacher.name} quedo lista con fecha {eventDate}. Puedes cerrar esta
            ventana y continuar con la planificacion.
          </Text>
          <Pressable onPress={() => router.back()} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Cerrar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.sheet}>
        <View style={styles.sheetHeader}>
          <View style={styles.sheetHeaderText}>
            <Text style={styles.sheetTitle}>Solicitud de reserva</Text>
            <Text style={styles.sheetSubtitle}>
              Completa los datos iniciales para contactar a {preacher.name}.
            </Text>
          </View>

          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <Feather name="x" size={22} color={palette.text} />
          </Pressable>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>{preacher.name}</Text>
          <Text style={styles.summaryText}>
            {preacher.role} · {preacher.association} · {preacher.city}
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            value={activityName}
            onChangeText={setActivityName}
            placeholder="Nombre de la actividad"
            placeholderTextColor={palette.textSoft}
            style={styles.input}
          />
          <View style={styles.row}>
            <TextInput
              value={eventDate}
              onChangeText={setEventDate}
              placeholder="Fecha"
              placeholderTextColor={palette.textSoft}
              style={styles.input}
            />
            <TextInput
              value={churchName}
              onChangeText={setChurchName}
              placeholder="Iglesia"
              placeholderTextColor={palette.textSoft}
              style={styles.input}
            />
          </View>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Comentarios, horario deseado o enfoque del mensaje"
            placeholderTextColor={palette.textSoft}
            multiline
            style={[styles.input, styles.notesInput]}
          />
        </View>

        <View style={styles.footer}>
          <Pressable onPress={() => router.back()} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Cancelar</Text>
          </Pressable>
          <Pressable onPress={() => setSent(true)} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Enviar solicitud</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EEF3FB',
    padding: 24,
    justifyContent: 'center',
  },
  sheet: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    padding: 30,
    borderRadius: 30,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    gap: 20,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 14,
  },
  sheetHeaderText: {
    flex: 1,
    gap: 8,
  },
  sheetTitle: {
    ...appText('800'),
    fontSize: 30,
    color: palette.text,
  },
  sheetSubtitle: {
    ...appText('500'),
    fontSize: 16,
    lineHeight: 25,
    color: palette.textMuted,
  },
  closeButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.background,
  },
  summaryCard: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: palette.surfaceMuted,
    gap: 4,
  },
  summaryTitle: {
    ...appText('800'),
    fontSize: 20,
    color: palette.text,
  },
  summaryText: {
    ...appText('600'),
    fontSize: 15,
    color: palette.textMuted,
  },
  form: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  input: {
    flexGrow: 1,
    minWidth: 220,
    minHeight: 58,
    paddingHorizontal: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#FAFBFE',
    ...appText('600'),
    fontSize: 16,
    color: palette.text,
  },
  notesInput: {
    minHeight: 120,
    paddingTop: 16,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: 14,
  },
  secondaryButton: {
    paddingHorizontal: 22,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: palette.surfaceMuted,
  },
  secondaryButtonText: {
    ...appText('700'),
    fontSize: 15,
    color: palette.text,
  },
  primaryButton: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: palette.primary,
  },
  primaryButtonText: {
    ...appText('700'),
    fontSize: 15,
    color: '#FFFFFF',
  },
  successCard: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 32,
    borderRadius: 30,
    backgroundColor: palette.surface,
    alignItems: 'center',
    gap: 16,
  },
  successTitle: {
    ...appText('800'),
    fontSize: 28,
    color: palette.text,
  },
  successText: {
    ...appText('500'),
    fontSize: 16,
    lineHeight: 26,
    textAlign: 'center',
    color: palette.textMuted,
  },
});
