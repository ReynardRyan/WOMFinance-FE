import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../hooks/useTheme';
import { useAuthStore } from '../../store/authStore';
import { FontSize, Spacing, BorderRadius } from '../../constants/spacing';
import AppButton from '../../components/common/AppButton';
import { ProfileScreenProps } from '../../navigation/types';

const ProfileScreen: React.FC<ProfileScreenProps> = () => {
  const { colors } = useTheme();
  const { userEmail, logout } = useAuthStore();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.avatarWrapper, { backgroundColor: colors.primarySecondary }]}>
        <Ionicons name="person" size={40} color={colors.white} />
      </View>

      <Text style={[styles.label, { color: colors.textSecondary }]}>Email</Text>
      <Text style={[styles.email, { color: colors.text }]}>{userEmail}</Text>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <AppButton
        title="Logout"
        variant="danger"
        onPress={logout}
        fullWidth
        style={styles.logoutButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.xl,
  },
  avatarWrapper: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: FontSize.sm,
    alignSelf: 'flex-start',
    marginBottom: Spacing.xs,
  },
  email: {
    fontSize: FontSize.md,
    fontWeight: '500',
    alignSelf: 'flex-start',
  },
  divider: {
    width: '100%',
    height: 1,
    marginVertical: Spacing.xl,
  },
  logoutButton: {
    marginTop: Spacing.sm,
  },
});

export default ProfileScreen;
