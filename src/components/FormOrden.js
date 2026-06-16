import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function FormOrden({ datos, setDatos }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Entidad: ORDEN_TRABAJO</Text>
      
      <Text style={styles.label}>Tipo de máquina o artefacto:</Text>
      <Picker 
        selectedValue={datos.artefacto} 
        onValueChange={(val) => setDatos({...datos, artefacto: val})}
        style={styles.picker}
      >
        <Picker.Item label="Lavadora" value="Lavadora" />
        <Picker.Item label="Secadora" value="Secadora" />
        <Picker.Item label="Nevera" value="Nevera" />
        <Picker.Item label="Aire Acondicionado" value="Aire Acondicionado" />
        <Picker.Item label="Calefón" value="Calefón" />
      </Picker>

      <TextInput 
        style={[styles.input, { height: 50 }]} 
        placeholder="Descripción del Daño *" 
        multiline
        value={datos.danio} 
        onChangeText={(txt) => setDatos({...datos, danio: txt})} 
      />

      <Text style={styles.label}>Tipo de Mantenimiento:</Text>
      <Picker 
        selectedValue={datos.mantenimiento} 
        onValueChange={(val) => setDatos({...datos, mantenimiento: val})}
        style={styles.picker}
      >
        <Picker.Item label="Semestral" value="Semestral" />
        <Picker.Item label="Anual" value="Anual" />
        <Picker.Item label="Correctivo de emergencia" value="Correctivo de emergencia" />
      </Picker>

      <Text style={styles.label}>Estado de Alerta Calculado:</Text>
      <View style={[styles.statusBadge, { backgroundColor: datos.mantenimiento === 'Correctivo de emergencia' ? '#FFEBEE' : '#E8F5E9' }]}>
        <Text style={{ color: datos.mantenimiento === 'Correctivo de emergencia' ? '#C62828' : '#2E7D32', fontWeight: 'bold' }}>
          {datos.mantenimiento === 'Correctivo de emergencia' ? "⚠️ Vencido / Urgente" : "✅ Vigente / Próximo"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 16, borderWith: 1, borderColor: '#eee' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#007BFF' },
  label: { fontSize: 13, fontWeight: '600', marginTop: 8, color: '#555' },
  input: { borderBottomWidth: 1, borderColor: '#ccc', paddingVertical: 6, marginBottom: 12, fontSize: 15 },
  picker: { height: 40, marginVertical: 8, backgroundColor: '#f9f9f9' },
  statusBadge: { padding: 10, borderRadius: 6, marginTop: 5, alignItems: 'center' }
});
