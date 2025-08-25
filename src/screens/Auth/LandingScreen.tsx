import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Button from '../../components/common/Button';
import { colors, spacing, typography } from '../../constants/theme';

import { StackNavigationProp } from '@react-navigation/stack';

type LandingScreenProps = {
  navigation: StackNavigationProp<any>;
};

const LandingScreen: React.FC<LandingScreenProps> = ({ navigation }: LandingScreenProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🚀</Text>
          <Text style={styles.appName}>MyApp</Text>
          <Text style={styles.tagline}>Welcome to your amazing journey</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Sign In"
            onPress={() => navigation.navigate('SignIn')}
            variant="primary"
            size="large"
          />
          <Button
            title="Sign Up"
            onPress={() => navigation.navigate('SignUp')}
            variant="secondary"
            size="large"
            style={styles.secondaryButton}
            textStyle={styles.secondaryButtonText}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl * 2,
  },
  logoEmoji: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  appName: {
    fontSize: typography.fontSize.xxlarge,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: spacing.sm,
  },
  tagline: {
    fontSize: typography.fontSize.medium,
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.9,
  },
  buttonContainer: {
    width: '100%',
    gap: spacing.md,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderColor: '#ffffff',
  },
  secondaryButtonText: {
    color: '#ffffff',
  },
});

export default LandingScreen;