import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function FormCliente({ datos, setDatos }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Entidad: CLIENTE</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Nombres completos *" 
        value={datos.nombre} 
        onChangeText={(txt) => setDatos({...datos, nombre: txt})} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Teléfono *" 
        keyboardType="phone-pad"
        value={datos.telefono} 
        onChangeText={(txt) => setDatos({...datos, telefono: txt})} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Dirección (Texto / Coordenadas)" 
        value={datos.direccion} 
        onChangeText={(txt) => setDatos({...datos, direccion: txt})} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Correo Electrónico (Validación)" 
        keyboardType="email-address"
        autoCapitalize="none"
        value={datos.correo} 
        onChangeText={(txt) => setDatos({...datos, correo: txt})} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 16, borderWith: 1, borderColor: '#eee' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#007BFF' },
  input: { borderBottomWidth: 1, borderColor: '#ccc', paddingVertical: 6, marginBottom: 12, fontSize: 15 }
});
