import React, { useState, useContext } from 'react';
import {
  View, Text, KeyboardAvoidingView, Platform, ScrollView,
  TouchableOpacity, StyleSheet, Alert, ActivityIndicator, TextInput,
} from 'react-native';
import { AuthContext } from '../../auth/context/AuthContext';
import { colors } from '../../styles/colors';
import { spacing, borderRadius } from '../../styles/spacing';
import { typography } from '../../styles/typography';

export const LoginScreen = () => {
  const { login, isLoading } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateEmail = (email: string) => {
    if (!email) return 'Vui lòng nhập email';
    if (!/\S+@\S+\.\S+/.test(email)) return 'Email không hợp lệ';
    return '';
  };

  const validatePassword = (password: string) => {
    if (!password) return 'Vui lòng nhập mật khẩu';
    if (password.length < 4) return 'Mật khẩu phải có ít nhất 4 ký tự';
    return '';
  };

  const handleLogin = async () => {
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    
    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      return;
    }
    
    const result = await login(email, password);
    if (!result.success) {
      Alert.alert('Đăng nhập thất bại', result.message);
    }
  };

  const fillDemoAccount = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrors({ email: '', password: '' });
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {/* Logo */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>FAMS</Text>
          </View>
          <Text style={styles.title}>Chấm công ngoài công trình</Text>
          <Text style={styles.subtitle}>Đăng nhập để tiếp tục</Text>
        </View>

        {/* Demo Accounts */}
        <View style={styles.demoCard}>
          <Text style={styles.demoTitle}>📱 Tài khoản demo</Text>
          <TouchableOpacity style={styles.demoItem} onPress={() => fillDemoAccount('nguyenvanan@fams.com', '123456')}>
            <Text style={styles.demoEmail}>nguyenvanan@fams.com</Text>
            <Text style={styles.demoRole}>👤 Nhân viên</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.demoItem} onPress={() => fillDemoAccount('truongphong@fams.com', '123456')}>
            <Text style={styles.demoEmail}>truongphong@fams.com</Text>
            <Text style={styles.demoRole}>👔 Giám sát</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.demoItem} onPress={() => fillDemoAccount('hr@fams.com', '123456')}>
            <Text style={styles.demoEmail}>hr@fams.com</Text>
            <Text style={styles.demoRole}>📋 HR Manager</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.demoItem} onPress={() => fillDemoAccount('admin@fams.com', '123456')}>
            <Text style={styles.demoEmail}>admin@fams.com</Text>
            <Text style={styles.demoRole}>⚙️ Company Admin</Text>
          </TouchableOpacity>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Nhap email"
              value={email}
              onChangeText={(text) => { setEmail(text); setErrors({ ...errors, email: '' }); }}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Mật khẩu</Text>
            <View style={styles.passwordWrapper}>
              <TextInput
                style={[styles.input, styles.passwordInput, errors.password && styles.inputError]}
                placeholder="Nhap mat khau"
                value={password}
                onChangeText={(text) => { setPassword(text); setErrors({ ...errors, password: '' }); }}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                <Text>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
            {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={isLoading}>
            {isLoading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.loginButtonText}>ĐĂNG NHẬP</Text>}
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Chưa có tài khoản? <Text style={styles.footerLink}>Liên hệ HR</Text></Text>
          <Text style={styles.versionText}>Phiên bản 1.0.0 (MVP)</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, paddingHorizontal: spacing.xl, paddingTop: spacing['3xl'], paddingBottom: spacing['2xl'] },
  header: { alignItems: 'center', marginBottom: spacing.xl },
  logoContainer: { width: 80, height: 80, backgroundColor: colors.primary, borderRadius: borderRadius.full, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg },
  logoText: { fontSize: typography.size['2xl'], fontWeight: '700', color: colors.white },
  title: { fontSize: typography.size.xl, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.xs },
  subtitle: { fontSize: typography.size.md, color: colors.textSecondary },
  demoCard: { backgroundColor: colors.infoLight, borderRadius: borderRadius.lg, padding: spacing.base, marginBottom: spacing.xl },
  demoTitle: { fontSize: typography.size.sm, fontWeight: '600', color: colors.info, marginBottom: spacing.sm },
  demoItem: { paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.info + '30' },
  demoEmail: { fontSize: typography.size.sm, fontWeight: '500', color: colors.textPrimary },
  demoRole: { fontSize: typography.size.xs, color: colors.info, marginTop: 2 },
  form: { marginBottom: spacing.xl },
  inputContainer: { marginBottom: spacing.base },
  label: { fontSize: typography.size.sm, fontWeight: '500', color: colors.textPrimary, marginBottom: spacing.xs },
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: borderRadius.md, paddingHorizontal: spacing.base, paddingVertical: spacing.md, fontSize: typography.size.base },
  inputError: { borderColor: colors.error },
  passwordWrapper: { flexDirection: 'row', alignItems: 'center' },
  passwordInput: { flex: 1 },
  eyeButton: { position: 'absolute', right: spacing.base, padding: spacing.xs },
  errorText: { fontSize: typography.size.xs, color: colors.error, marginTop: spacing.xs },
  loginButton: { backgroundColor: colors.primary, borderRadius: borderRadius.md, paddingVertical: spacing.base, alignItems: 'center', marginTop: spacing.sm },
  loginButtonText: { fontSize: typography.size.base, fontWeight: '600', color: colors.white },
  footer: { alignItems: 'center', marginTop: 'auto' },
  footerText: { fontSize: typography.size.sm, color: colors.textSecondary, marginBottom: spacing.md },
  footerLink: { color: colors.primary, fontWeight: '500' },
  versionText: { fontSize: typography.size.xs, color: colors.textHint },
});