import React, {useState, useRef} from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardTypeOptions,
  TextInputProps,
} from 'react-native';
import {colors, spacing, typography} from '../../constants/theme';

interface BaseInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  error?: string|null;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  style?: object;
}

interface OTPInputProps extends BaseInputProps {
  variant: 'otp';
  length?: number;
  onOTPComplete?: (otp: string) => void;
}

interface RegularInputProps extends BaseInputProps {
  variant?: 'default';
}

type InputProps = (OTPInputProps | RegularInputProps) & TextInputProps;

const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value = '',
  onChangeText,
  error,
  keyboardType,
  autoCapitalize = 'sentences',
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [otpValues, setOtpValues] = useState<string[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const isOTPInput = 'variant' in props && props.variant === 'otp';
  const otpLength = isOTPInput ? props.length || 6 : 6;

  React.useEffect(() => {
    if (isOTPInput) {
      setOtpValues(new Array(otpLength).fill(''));
      inputRefs.current = new Array(otpLength).fill(null);
    }
  }, [isOTPInput, otpLength]);

  const handleOTPChange = (text: string, index: number) => {
    if (!isOTPInput) return;

    const newOtpValues = [...otpValues];

    // Handle paste operation
    if (text.length > 1) {
      const digits = text.replace(/\D/g, '').slice(0, otpLength);
      for (let i = 0; i < otpLength; i++) {
        newOtpValues[i] = digits[i] || '';
      }
      setOtpValues(newOtpValues);

      // Focus on the next empty input or the last one
      const nextIndex = Math.min(digits.length, otpLength - 1);
      inputRefs.current[nextIndex]?.focus();
      setFocusedIndex(nextIndex);

      const otpString = newOtpValues.join('');
      onChangeText?.(otpString);
      if ('onOTPComplete' in props && otpString.length === otpLength) {
        props.onOTPComplete?.(otpString);
      }
      return;
    }

    // Handle single character input
    if (/^\d$/.test(text) || text === '') {
      newOtpValues[index] = text;
      setOtpValues(newOtpValues);

      const otpString = newOtpValues.join('');
      onChangeText?.(otpString);

      // Auto-focus next input
      if (text && index < otpLength - 1) {
        inputRefs.current[index + 1]?.focus();
        setFocusedIndex(index + 1);
      }

      if ('onOTPComplete' in props && otpString.length === otpLength) {
        props.onOTPComplete?.(otpString);
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setFocusedIndex(index - 1);
    }
  };

  if (isOTPInput) {
    return (
      <View style={[styles.container, style]}>
        {label && <Text style={styles.label}>{label}</Text>}
        <View style={styles.otpContainer}>
          {Array.from({length: otpLength}, (_, index) => (
            <TextInput
              key={index}
              ref={ref => (inputRefs.current[index] = ref)}
              style={[
                styles.otpInput,
                focusedIndex === index && styles.focusedOtpInput,
                error && styles.errorOtpInput,
              ]}
              value={otpValues[index] || ''}
              onChangeText={text => handleOTPChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              onFocus={() => setFocusedIndex(index)}
              keyboardType="numeric"
              maxLength={otpLength} // Allow paste
              textAlign="center"
              selectTextOnFocus
              {...props}
            />
          ))}
        </View>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  }

  // Regular input
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.focusedContainer,
          error && styles.errorContainer,
        ]}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: typography.fontSize.medium,
    fontWeight: 'medium',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  focusedContainer: {
    borderColor: colors.primary,
  },
  errorContainer: {
    borderColor: colors.error,
  },
  input: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize.medium,
    color: colors.textPrimary,
  },
  // OTP Input Styles
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.surface,
    fontSize: typography.fontSize.large,
    fontWeight: 'medium',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  focusedOtpInput: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  errorOtpInput: {
    borderColor: colors.error,
  },
  errorText: {
    fontSize: typography.fontSize.small,
    color: colors.error,
    marginTop: spacing.xs,
  },
});

export default Input;
