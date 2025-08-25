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

type NavigationProp = {
  navigate: (screen: string) => void;
};

type SignInScreenProps = {
  navigation: NavigationProp;
};

type FormErrors = {
  email?: string | null;
  otp?: string | null;
};

const SignInScreen: React.FC<SignInScreenProps> = ({navigation}) => {
  const {requestLoginOtp, verifyLoginOtp, resendOtp, loading} = useAuth();
  const [email, setEmail] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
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

  const validateEmail = (): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setErrors(prev => ({...prev, email: 'Email is required'}));
      return false;
    }
    if (!emailRegex.test(email)) {
      setErrors(prev => ({
        ...prev,
        email: 'Please enter a valid email address',
      }));
      return false;
    }
    setErrors(prev => ({...prev, email: null}));
    return true;
  };

  const handleSendOTP = async (): Promise<void> => {
    if (!validateEmail()) return;

    const result = await requestLoginOtp(email);

    if (result.success) {
      setShowOTPInput(true);
      setTimer(60);
      setCanResend(false);
      Alert.alert('Success', `OTP has been sent to ${email}`);
    } else {
      Alert.alert('Error', result.error || 'Failed to send OTP');
    }
  };

  const handleVerifyOTP = async (): Promise<void> => {
    if (otp.length !== 6) {
      setErrors(prev => ({
        ...prev,
        otp: 'Please enter the complete 6-digit OTP',
      }));
      return;
    }

    setErrors(prev => ({...prev, otp: null}));
    const result = await verifyLoginOtp(email, otp);

    if (!result.success) {
      setErrors(prev => ({...prev, otp: result.error || 'Invalid OTP'}));
    } else {
      // Navigation will be handled automatically by AppNavigator based on user state
      Alert.alert('Success', 'Logged in successfully!');
    }
  };

  const handleOTPComplete = async (completedOTP: string): Promise<void> => {
    setOtp(completedOTP);
    setErrors(prev => ({...prev, otp: null})); // Clear any existing errors

    if (completedOTP.length === 6) {
      // Auto-verify when OTP is complete
      const result = await verifyLoginOtp(email, completedOTP);
      if (!result.success) {
        setErrors(prev => ({...prev, otp: result.error || 'Invalid OTP'}));
      } else {
        Alert.alert('Success', 'Logged in successfully!');
      }
    }
  };

  const handleResendOTP = async (): Promise<void> => {
    const result = await resendOtp(email, 'login');
    if (result.success) {
      setTimer(60);
      setCanResend(false);
      setOtp('');
      setErrors(prev => ({...prev, otp: null}));
      Alert.alert('Success', 'OTP has been resent to your email');
    } else {
      Alert.alert('Error', result.error || 'Failed to resend OTP');
    }
  };

  const handleChangeEmail = (): void => {
    setShowOTPInput(false);
    setOtp('');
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

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            {showOTPInput
              ? 'Enter the OTP sent to your email'
              : 'Enter your email address to continue'}
          </Text>
        </View>

        <View style={styles.form}>
          {!showOTPInput ? (
            <Input
              label="Email Address"
              placeholder="Enter your email"
              value={email}
              onChangeText={(value: string) => {
                setEmail(value);
                if (errors.email) {
                  setErrors(prev => ({...prev, email: null}));
                }
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.email}
            />
          ) : (
            <View style={styles.otpSection}>
              <Text style={styles.otpSentText}>
                OTP sent to {maskEmail(email)}
              </Text>

              <Input
                variant="otp"
                label="Enter 6-digit OTP"
                value={otp}
                onChangeText={setOtp}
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
            </View>
          )}

          <Button
            title={showOTPInput ? 'Verify & Sign In' : 'Send OTP'}
            onPress={showOTPInput ? handleVerifyOTP : handleSendOTP}
            loading={loading}
            disabled={showOTPInput && otp.length !== 6}
            style={styles.actionButton}
          />

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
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

export default SignInScreen;