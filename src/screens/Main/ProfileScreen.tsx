import React from 'react';
import {View, Text, StyleSheet, ScrollView, Alert} from 'react-native';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import {colors, spacing, typography} from '../../constants/theme';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useAuth} from '../../context/authContext';

const profileOptions = [
  {
    id: 1,
    icon: '⚙️',
    title: 'Settings',
    description: 'App preferences and configuration',
  },
  {
    id: 2,
    icon: '📊',
    title: 'Activity',
    description: 'View your activity and usage stats',
  },
  {
    id: 3,
    icon: '🔔',
    title: 'Notifications',
    description: 'Manage your notification preferences',
  },
  {
    id: 4,
    icon: '🔐',
    title: 'Privacy & Security',
    description: 'Manage your privacy settings',
  },
  {
    id: 5,
    icon: '❓',
    title: 'Help & Support',
    description: 'Get help and contact support',
  },
];
const ProfileScreen = () => {
  const {user, signout} = useAuth();
  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {},
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.fullName?.[0]?.toUpperCase() || 'U'}</Text>
          </View>
          <Text style={styles.profileName}>{user?.fullName || 'User'}</Text>
          <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
        </View>

        <View style={styles.optionsSection}>
          {profileOptions.map(option => (
            <Card
              key={option.id}
              onPress={() => console.log(`Pressed ${option.title}`)}>
              <View style={styles.optionItem}>
                <Text style={styles.optionIcon}>{option.icon}</Text>
                <View style={styles.optionContent}>
                  <Text style={styles.optionTitle}>{option.title}</Text>
                  <Text style={styles.optionDescription}>
                    {option.description}
                  </Text>
                </View>
                <Text style={styles.optionArrow}>›</Text>
              </View>
            </Card>
          ))}
        </View>

        <View style={styles.logoutSection}>
          <Button
            title="Sign Out"
            onPress={handleLogout}
            variant="outline"
            style={styles.logoutButton}
            textStyle={styles.logoutButtonText}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingVertical: spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: typography.fontSize.xxlarge,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  profileName: {
    fontSize: typography.fontSize.xlarge,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    fontSize: typography.fontSize.medium,
    color: colors.textSecondary,
  },
  optionsSection: {
    flex: 1,
    marginBottom: spacing.xl,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: typography.fontSize.medium,
    fontWeight: 'medium',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  optionDescription: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
  },
  optionArrow: {
    fontSize: typography.fontSize.xlarge,
    color: colors.textSecondary,
  },
  logoutSection: {
    paddingVertical: spacing.md,
  },
  logoutButton: {
    borderColor: colors.error,
  },
  logoutButtonText: {
    color: colors.error,
  },
});

export default ProfileScreen;
