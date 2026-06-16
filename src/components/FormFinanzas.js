import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function FormFinanzas({ cotizacion, gastos, setCotizacion, setGastos, ganancia }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Entidad: FINANZAS</Text>
      
      <Text style={styles.label}>Cotización al Cliente ($):</Text>
      <TextInput 
        style={styles.input} 
        placeholder="0.00" 
        keyboardType="numeric" 
        value={cotizacion.toString()}
        onChangeText={(txt) => setCotizacion(txt)} // Actualiza el estado en App.js
      />

      <Text style={styles.label}>Gastos / Costo de Repuestos ($):</Text>
      <TextInput 
        style={styles.input} 
        placeholder="0.00" 
        keyboardType="numeric" 
        value={gastos.toString()}
        onChangeText={(txt) => setGastos(txt)} // Actualiza el estado en App.js
      />

      <Text style={[styles.gananciaTxt, { color: ganancia >= 0 ? '#2E7D32' : '#C62828' }]}>
        GANANCIA NETA: ${ganancia.toFixed(2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 16, borderWidth: 1, borderColor: '#eee' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#007BFF' },
  label: { fontSize: 13, fontWeight: '600', color: '#555' },
  input: { borderBottomWidth: 1, borderColor: '#ccc', paddingVertical: 6, marginBottom: 12, fontSize: 15, backgroundColor: '#fdfdfd' },
  gananciaTxt: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginTop: 10 }
});
