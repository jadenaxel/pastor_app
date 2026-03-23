import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppShell, PageSection, appText } from '@/components/app-shell';
import { palette } from '@/constants/app-theme';
import { profileData } from '@/constants/mock-data';

export default function ProfileScreen() {
  const [form, setForm] = useState({
    firstName: profileData.firstName,
    lastName: profileData.lastName,
    publicName: profileData.publicName,
    phone: profileData.phone,
    association: profileData.association,
    district: profileData.district,
    bio: profileData.bio,
    password: '',
    confirmPassword: '',
  });
  const [savedMessage, setSavedMessage] = useState('');

  const handleSave = () => {
    setSavedMessage('Cambios listos para sincronizar.');
  };

  return (
    <AppShell activeRoute="/perfil">
      <View style={styles.heroBand} />

      <PageSection style={styles.profileLayout}>
        <View style={styles.summaryCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileAvatarText}>YD</Text>
            </View>
          </View>

          <Text style={styles.accountLabel}>TU CUENTA</Text>
          <Text style={styles.userName}>{profileData.publicName}</Text>
          <View style={styles.rolePill}>
            <Text style={styles.rolePillText}>Rol: {profileData.role}</Text>
          </View>

          <View style={styles.summaryRows}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Correo</Text>
              <Text style={styles.summaryValue}>{profileData.email}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Miembro desde</Text>
              <Text style={styles.summaryValue}>{profileData.joinedAt}</Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View style={[styles.statusChip, styles.statusChipSuccess]}>
              <Text style={styles.statusChipText}>Correo verificado</Text>
            </View>
            <View style={[styles.statusChip, styles.statusChipSuccess]}>
              <Text style={styles.statusChipText}>Cuenta aprobada</Text>
            </View>
            <View style={[styles.statusChip, styles.statusChipInfo]}>
              <Text style={styles.statusChipText}>Activo</Text>
            </View>
          </View>

          <Text style={styles.summaryFootnote}>
            Necesitas cambiar tu correo o tus permisos? Ponte en contacto con un administrador.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Editar perfil</Text>
          <Text style={styles.formIntro}>
            Actualiza tus datos basicos y establece una nueva contrasena cuando lo necesites.
          </Text>

          <Text style={styles.sectionLabel}>Informacion personal</Text>
          <View style={styles.row}>
            <TextInput
              value={form.firstName}
              onChangeText={(value) => setForm((current) => ({ ...current, firstName: value }))}
              placeholder="Nombre"
              placeholderTextColor={palette.textSoft}
              style={styles.input}
            />
            <TextInput
              value={form.lastName}
              onChangeText={(value) => setForm((current) => ({ ...current, lastName: value }))}
              placeholder="Apellidos"
              placeholderTextColor={palette.textSoft}
              style={styles.input}
            />
          </View>

          <TextInput
            value={form.publicName}
            onChangeText={(value) => setForm((current) => ({ ...current, publicName: value }))}
            placeholder="Nombre publico"
            placeholderTextColor={palette.textSoft}
            style={styles.input}
          />
          <Text style={styles.helperText}>Asi aparecera tu nombre en los listados publicos.</Text>

          <Text style={styles.sectionLabel}>Contacto</Text>
          <TextInput
            editable={false}
            value={profileData.email}
            placeholderTextColor={palette.textSoft}
            style={[styles.input, styles.inputDisabled]}
          />
          <TextInput
            value={form.phone}
            onChangeText={(value) => setForm((current) => ({ ...current, phone: value }))}
            placeholder="Telefono"
            placeholderTextColor={palette.textSoft}
            style={styles.input}
          />

          <View style={styles.row}>
            <TextInput
              value={form.association}
              onChangeText={(value) => setForm((current) => ({ ...current, association: value }))}
              placeholder="Asociacion"
              placeholderTextColor={palette.textSoft}
              style={styles.input}
            />
            <TextInput
              value={form.district}
              onChangeText={(value) => setForm((current) => ({ ...current, district: value }))}
              placeholder="Distrito"
              placeholderTextColor={palette.textSoft}
              style={styles.input}
            />
          </View>

          <Text style={styles.sectionLabel}>Biografia</Text>
          <TextInput
            value={form.bio}
            onChangeText={(value) => setForm((current) => ({ ...current, bio: value }))}
            placeholder="Describe tu rol y enfoque ministerial"
            placeholderTextColor={palette.textSoft}
            multiline
            style={[styles.input, styles.textArea]}
          />

          <Text style={styles.sectionLabel}>Seguridad</Text>
          <View style={styles.row}>
            <TextInput
              value={form.password}
              onChangeText={(value) => setForm((current) => ({ ...current, password: value }))}
              placeholder="Nueva contrasena"
              placeholderTextColor={palette.textSoft}
              secureTextEntry
              style={styles.input}
            />
            <TextInput
              value={form.confirmPassword}
              onChangeText={(value) =>
                setForm((current) => ({ ...current, confirmPassword: value }))
              }
              placeholder="Confirmar contrasena"
              placeholderTextColor={palette.textSoft}
              secureTextEntry
              style={styles.input}
            />
          </View>

          {savedMessage ? <Text style={styles.savedMessage}>{savedMessage}</Text> : null}

          <Pressable onPress={handleSave} style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Guardar cambios</Text>
          </Pressable>
        </View>
      </PageSection>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  heroBand: {
    height: 140,
    backgroundColor: '#EEF3FB',
  },
  profileLayout: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 28,
    marginTop: -84,
  },
  summaryCard: {
    flex: 0.95,
    minWidth: 320,
    padding: 36,
    borderRadius: 34,
    backgroundColor: palette.darkCard,
    gap: 18,
  },
  avatarWrap: {
    alignItems: 'center',
    paddingTop: 10,
  },
  profileAvatar: {
    width: 132,
    height: 132,
    borderRadius: 66,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  profileAvatarText: {
    ...appText('800'),
    fontSize: 44,
    color: '#FFFFFF',
  },
  accountLabel: {
    ...appText('500'),
    fontSize: 14,
    letterSpacing: 4,
    textAlign: 'center',
    color: 'rgba(255,255,255,0.6)',
  },
  userName: {
    ...appText('800'),
    fontSize: 46,
    textAlign: 'center',
    color: '#FFFFFF',
  },
  rolePill: {
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  rolePillText: {
    ...appText('700'),
    fontSize: 14,
    color: '#FFFFFF',
  },
  summaryRows: {
    gap: 14,
    marginTop: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  summaryLabel: {
    ...appText('500'),
    fontSize: 16,
    color: 'rgba(255,255,255,0.64)',
  },
  summaryValue: {
    ...appText('700'),
    flexShrink: 1,
    fontSize: 16,
    textAlign: 'right',
    color: '#FFFFFF',
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 8,
  },
  statusChip: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
  },
  statusChipSuccess: {
    backgroundColor: 'rgba(38, 176, 126, 0.2)',
  },
  statusChipInfo: {
    backgroundColor: 'rgba(109, 164, 255, 0.2)',
  },
  statusChipText: {
    ...appText('700'),
    fontSize: 15,
    color: '#CFE8FF',
  },
  summaryFootnote: {
    ...appText('500'),
    marginTop: 10,
    fontSize: 16,
    lineHeight: 25,
    color: 'rgba(255,255,255,0.72)',
  },
  formCard: {
    flex: 1.15,
    minWidth: 340,
    padding: 36,
    borderRadius: 34,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    gap: 16,
  },
  formTitle: {
    ...appText('800'),
    fontSize: 36,
    color: palette.text,
  },
  formIntro: {
    ...appText('500'),
    fontSize: 18,
    lineHeight: 30,
    color: palette.textMuted,
  },
  sectionLabel: {
    ...appText('800'),
    marginTop: 12,
    paddingBottom: 14,
    fontSize: 18,
    color: palette.text,
    borderBottomWidth: 1,
    borderBottomColor: '#D9E4FF',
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
  inputDisabled: {
    backgroundColor: '#E9EEF7',
    color: palette.textMuted,
  },
  helperText: {
    ...appText('500'),
    fontSize: 14,
    color: palette.textMuted,
  },
  textArea: {
    minHeight: 124,
    paddingTop: 16,
    textAlignVertical: 'top',
  },
  savedMessage: {
    ...appText('700'),
    fontSize: 15,
    color: palette.success,
  },
  saveButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 26,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: palette.primary,
  },
  saveButtonText: {
    ...appText('700'),
    fontSize: 16,
    color: '#FFFFFF',
  },
});
