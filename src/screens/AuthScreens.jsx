import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AuthInput from '../components/AuthInput';
import CustomButton from '../components/CustomButton';
import ScreenContainer from '../components/ScreenContainer';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { SCREENS } from '../constants/screens';

function ScreenBox({ children }) {
  return (
    <ScreenContainer scroll maxLandscape={500}>
      <View style={styles.container}>{children}</View>
    </ScreenContainer>
  );
}

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const canSubmit = email.includes('@') && password.length >= 4;

  const login = () => {
    if (!canSubmit) {
      setError('Enter a valid email and at least 4 password characters.');
      return;
    }
    setError('');
    navigation.navigate(SCREENS.DRAWER_ROOT);
  };

  return (
    <ScreenBox>
      <View style={styles.heroImage} />
      <Text style={styles.welcome}>Welcome!</Text>
      <AuthInput placeholder="Email Address" value={email} onChangeText={setEmail} />
      <AuthInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <CustomButton title="Login" icon="log-in-outline" fullWidth onPress={login} />
      <TouchableOpacity onPress={() => navigation.navigate(SCREENS.SIGNUP)}>
        <Text style={styles.helper}>Not a member? Register now</Text>
      </TouchableOpacity>
    </ScreenBox>
  );
}

export function SignupScreen({ navigation }) {
  const [name, setName] = useState('Turchyn Student');
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('123456');
  const [confirmPassword, setConfirmPassword] = useState('123456');
  const [error, setError] = useState('');

  const submit = () => {
    if (!name.trim() || !email.includes('@') || password.length < 4 || password !== confirmPassword) {
      setError('Check name, email and matching passwords before continuing.');
      return;
    }
    setError('');
    navigation.navigate(SCREENS.CODE, { email });
  };

  return (
    <ScreenBox>
      <Text style={styles.centerTitle}>Sign up</Text>
      <AuthInput placeholder="Name" value={name} onChangeText={setName} />
      <AuthInput placeholder="Email Address" value={email} onChangeText={setEmail} />
      <AuthInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <AuthInput placeholder="Confirm password" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <CustomButton title="Continue" icon="arrow-forward-outline" fullWidth onPress={submit} />
    </ScreenBox>
  );
}

export function CodeScreen({ route, navigation }) {
  const email = route.params?.email ?? 'your email';
  const [digits, setDigits] = useState(['', '', '', '']);
  const [error, setError] = useState('');

  const code = useMemo(() => digits.join(''), [digits]);

  const updateDigit = (value, index) => {
    const normalized = value.replace(/[^0-9]/g, '').slice(-1);
    setDigits((current) => current.map((digit, digitIndex) => (digitIndex === index ? normalized : digit)));
  };

  const confirm = () => {
    if (code.length !== 4) {
      setError('Enter all 4 digits. Any 4-digit code is accepted in this demo.');
      return;
    }
    setError('');
    navigation.navigate(SCREENS.DRAWER_ROOT);
  };

  return (
    <ScreenBox>
      <Text style={styles.centerTitle}>Enter confirmation code</Text>
      <Text style={styles.profileNick}>A 4 digit code was sent to {email}.</Text>
      <View style={styles.codeRow}>
        {digits.map((digit, index) => (
          <TextInput
            key={index}
            value={digit}
            onChangeText={(value) => updateDigit(value, index)}
            keyboardType="number-pad"
            maxLength={1}
            style={styles.codeCell}
            textAlign="center"
          />
        ))}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <CustomButton title="Continue" icon={null} fullWidth onPress={confirm} />
    </ScreenBox>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
    overflow: 'hidden',
  },
  heroImage: {
    height: 180,
    backgroundColor: COLORS.primaryLight,
    marginHorizontal: -SPACING.lg,
    marginTop: -SPACING.lg,
  },
  welcome: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.text,
    marginTop: SPACING.md,
  },
  helper: {
    color: COLORS.primary,
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '800',
  },
  centerTitle: {
    textAlign: 'center',
    fontWeight: '900',
    color: COLORS.text,
    fontSize: 22,
  },
  profileNick: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
  },
  codeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    justifyContent: 'center',
  },
  codeCell: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontWeight: '900',
    fontSize: 18,
  },
  error: {
    color: COLORS.danger,
    textAlign: 'center',
    fontWeight: '700',
  },
});
