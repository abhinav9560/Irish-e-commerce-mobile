import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {useAuth} from '../../context/authContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import {colors, spacing, typography} from '../../constants/theme';

import type {StackNavigationProp} from '@react-navigation/stack';

type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

type SignUpScreenProps = {
  navigation: StackNavigationProp<AuthStackParamList, 'SignUp'>;
};

type FormErrors = {
  fullName?: string;
  email?: string;
  otp?: string;
};

const SignUpScreen: React.FC<SignUpScreenProps> = ({navigation}) => {
  const {requestSignupOtp, verifySignupOtp, resendOtp, loading} = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    otp: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showOTPInput, setShowOTPInput] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(0);
  const [canResend, setCanResend] = useState<boolean>(false);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOTP = async () => {
    if (!validateForm()) return;

    const result = await requestSignupOtp(formData.email);

    if (result.success) {
      setShowOTPInput(true);
      setTimer(60);
      setCanResend(false);
      Alert.alert('Success', `OTP has been sent to ${formData.email}`);
    } else {
      Alert.alert('Error', result.error || 'Failed to send OTP');
    }
  };

  const handleVerifyOTP = async (): Promise<void> => {
    if (formData.otp.length !== 6) {
      setErrors(prev => ({
        ...prev,
        otp: 'Please enter the complete 6-digit OTP',
      }));
      return;
    }

    setErrors(prev => ({...prev, otp: undefined}));
    const result = await verifySignupOtp(formData.email, formData.otp, formData.fullName);

    if (!result.success) {
      setErrors(prev => ({...prev, otp: result.error || 'Invalid OTP'}));
    } else {
      Alert.alert('Success', 'Account created successfully!');
    }
  };

  const handleOTPComplete = async (completedOTP: string): Promise<void> => {
    setFormData(prev => ({...prev, otp: completedOTP}));
    setErrors(prev => ({...prev, otp: undefined})); // Clear any existing errors

    if (completedOTP.length === 6) {
      // Auto-verify when OTP is complete
      const result = await verifySignupOtp(formData.email, completedOTP, formData.fullName);
      if (!result.success) {
        setErrors(prev => ({...prev, otp: result.error || 'Invalid OTP'}));
      } else {
        Alert.alert('Success', 'Account created successfully!');
      }
    }
  };

  const handleResendOTP = async (): Promise<void> => {
    const result = await resendOtp(formData.email, 'signup');
    if (result.success) {
      setTimer(60);
      setCanResend(false);
      setFormData(prev => ({...prev, otp: ''}));
      setErrors(prev => ({...prev, otp: undefined}));
      Alert.alert('Success', 'OTP has been resent to your email');
    } else {
      Alert.alert('Error', result.error || 'Failed to resend OTP');
    }
  };

  const handleChangeEmail = (): void => {
    setShowOTPInput(false);
    setFormData(prev => ({...prev, otp: ''}));
    setTimer(0);
    setCanResend(false);
    setErrors({});
  };

  const maskEmail = (email: string): string => {
    const [localPart, domain] = email.split('@');
    if (localPart.length <= 2) return email;
    const maskedLocal =
      localPart[0] +
      '*'.repeat(localPart.length - 2) +
      localPart[localPart.length - 1];
    return `${maskedLocal}@${domain}`;
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({...prev, [field]: value}));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({...prev, [field]: undefined}));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            {showOTPInput
              ? 'Enter the OTP sent to your email'
              : 'Sign up to get started'}
          </Text>
        </View>

        <View style={styles.form}>
          {!showOTPInput ? (
            <>
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChangeText={value => updateField('fullName', value)}
                autoCapitalize="words"
                error={errors.fullName}
              />

              <Input
                label="Email"
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={value => updateField('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                error={errors.email}
              />

              <Button
                title="Send OTP"
                onPress={handleSendOTP}
                loading={loading}
                style={styles.actionButton}
              />
            </>
          ) : (
            <View style={styles.otpSection}>
              <Text style={styles.otpSentText}>
                OTP sent to {maskEmail(formData.email)}
              </Text>

              <Input
                variant="otp"
                label="Enter 6-digit OTP"
                value={formData.otp}
                onChangeText={value => updateField('otp', value)}
                onOTPComplete={handleOTPComplete}
                error={errors.otp}
                length={6}
              />

              <View style={styles.resendSection}>
                {!canResend ? (
                  <Text style={styles.timerText}>
                    Resend OTP in 0:{timer.toString().padStart(2, '0')}
                  </Text>
                ) : (
                  <TouchableOpacity
                    onPress={handleResendOTP}
                    disabled={loading}>
                    <Text style={styles.resendText}>Resend OTP</Text>
                  </TouchableOpacity>
                )}
              </View>

              <TouchableOpacity
                style={styles.changeEmailButton}
                onPress={handleChangeEmail}>
                <Text style={styles.changeEmailText}>Change Email Address</Text>
              </TouchableOpacity>

              <Button
                title="Verify & Create Account"
                onPress={handleVerifyOTP}
                loading={loading}
                disabled={formData.otp.length !== 6}
                style={styles.actionButton}
              />
            </View>
          )}

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.linkText}>
              Already have an account? Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.xl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: typography.fontSize.xxlarge,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.medium,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  form: {
    gap: spacing.lg,
  },
  otpSection: {
    alignItems: 'center',
  },
  otpSentText: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  resendSection: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  timerText: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
  },
  resendText: {
    fontSize: typography.fontSize.small,
    color: colors.primary,
    fontWeight: 'medium',
  },
  changeEmailButton: {
    marginTop: spacing.sm,
  },
  changeEmailText: {
    fontSize: typography.fontSize.small,
    color: colors.textSecondary,
    textDecorationLine: 'underline',
  },
  actionButton: {
    marginTop: spacing.md,
  },
  linkButton: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  linkText: {
    color: colors.primary,
    fontSize: typography.fontSize.medium,
  },
});

export default SignUpScreen;