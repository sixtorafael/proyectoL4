import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { auth } from '../config/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError(''); setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      onLoginSuccess();
    } catch {
      setError("Usuario o contraseña incorrectos.");
    } finally { setLoading(false); }
  };

  const handleRegister = async () => {
    setError(''); setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      alert("Técnico registrado con éxito.");
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AgendaClara 🔑</Text>
      <TextInput style={styles.input} placeholder="Correo Electrónico" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Contraseña (mínimo 6 caracteres)" value={password} onChangeText={setPassword} secureTextEntry />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {loading ? <ActivityIndicator size="large" color="#007BFF" /> : (
        <>
          <TouchableOpacity style={styles.btnPrimary} onPress={handleLogin}><Text style={styles.btnTxt}>Ingresar</Text></TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary} onPress={handleRegister}><Text style={styles.btnTxt}>Registrar Técnico</Text></TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f5f5f5', maxWidth: 400, alignSelf: 'center', width: '100%' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 6, marginBottom: 12, borderWidth: 1, borderColor: '#ddd' },
  errorText: { color: 'red', marginBottom: 12, textAlign: 'center' },
  btnPrimary: { backgroundColor: '#007BFF', padding: 14, borderRadius: 6, alignItems: 'center', marginBottom: 10 },
  btnSecondary: { backgroundColor: '#6c757d', padding: 14, borderRadius: 6, alignItems: 'center' },
  btnTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
