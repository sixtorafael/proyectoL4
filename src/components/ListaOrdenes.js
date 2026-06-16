import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ListaOrdenes({ ordenes, onEliminar, onCompletar, onEditar }) {
  if (ordenes.length === 0) {
    return (
      <View style={styles.cardEmpty}>
        <Text style={styles.noData}>No hay órdenes de trabajo registradas en la nube.</Text>
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      {/* 📊 ENCABEZADO CON CONTABILIZACIÓN EN TIEMPO REAL */}
      <View style={styles.titleContainer}>
        <Text style={styles.sectionTitle}>Tareas y Mantenimientos Agendados</Text>
        <View style={styles.counterBadge}>
          <Text style={styles.counterText}>Total: {ordenes.length}</Text>
        </View>
      </View>
      
      {ordenes.map((item) => {
        const esUrgente = item.orden?.mantenimiento === 'Correctivo de emergencia';
        const yaCompletada = item.orden?.estadoAlerta === 'Completado';
        
        let leftBarColor = '#28A745'; // Verde por defecto
        if (esUrgente) leftBarColor = '#C62828'; // Rojo
        if (yaCompletada) leftBarColor = '#777'; // Gris de archivado

        return (
          <View key={item.id} style={[styles.taskCard, { borderLeftColor: leftBarColor, opacity: yaCompletada ? 0.75 : 1 }]}>
            <View style={styles.row}>
              <Text style={[styles.clientName, yaCompletada && styles.textStrikethrough]}>
                {item.cliente?.nombre || 'Sin Nombre'}
              </Text>
              <Text style={[styles.badge, { 
                backgroundColor: yaCompletada ? '#E0E0E0' : (esUrgente ? '#FFEBEE' : '#E8F5E9'), 
                color: yaCompletada ? '#555' : (esUrgente ? '#C62828' : '#2E7D32') 
              }]}>
                {yaCompletada ? "✅ Realizada" : item.orden?.artefacto}
              </Text>
            </View>

            <Text style={styles.details}>📞 {item.cliente?.telefono || 'S/T'}  |  📍 {item.cliente?.direccion || 'S/D'}</Text>
            <Text style={[styles.damageTxt, yaCompletada && styles.textStrikethrough]}>
              <Text style={{ fontWeight: 'bold' }}>Daño:</Text> {item.orden?.danio}
            </Text>
            
            <View style={styles.footerRow}>
              <Text style={styles.agendaTxt}>Plan: {item.orden?.mantenimiento}</Text>
              <Text style={styles.moneyTxt}>Ganancia: ${Number(item.finanzas?.ganancia || 0).toFixed(2)}</Text>
            </View>

            {/* BOTONES DE ADMINISTRACIÓN CRUD */}
            <View style={styles.actionBar}>
              {!yaCompletada && (
                <>
                  <TouchableOpacity style={[styles.actionBtn, styles.btnCheck]} onPress={() => onCompletar(item.id)}>
                    <Text style={styles.btnTextAction}>Completar</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={[styles.actionBtn, styles.btnEdit]} onPress={() => onEditar(item)}>
                    <Text style={styles.btnTextAction}>Editar</Text>
                  </TouchableOpacity>
                </>
              )}
              
              <TouchableOpacity style={[styles.actionBtn, styles.btnDelete]} onPress={() => onEliminar(item.id)}>
                <Text style={styles.btnTextAction}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { marginTop: 10, marginBottom: 30 },
  // Estilos del nuevo contenedor del título y contador
  titleContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, marginTop: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', flex: 1 },
  counterBadge: { backgroundColor: '#007BFF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  counterText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  
  cardEmpty: { backgroundColor: '#fff', padding: 16, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#eee' },
  noData: { color: '#777', fontStyle: 'italic' },
  taskCard: { backgroundColor: '#fff', padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#eee', borderLeftWidth: 5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  clientName: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  textStrikethrough: { textDecorationLine: 'line-through', color: '#888' },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, fontSize: 12, fontWeight: 'bold' },
  details: { fontSize: 13, color: '#666', marginBottom: 6 },
  damageTxt: { fontSize: 14, color: '#444', marginBottom: 10, backgroundColor: '#f9f9f9', padding: 6, borderRadius: 4 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 8, paddingBottom: 8, marginTop: 2 },
  agendaTxt: { fontSize: 13, color: '#555', fontWeight: '500' },
  moneyTxt: { fontSize: 14, fontWeight: 'bold', color: '#2E7D32' },
  actionBar: { flexDirection: 'row', gap: 8, marginTop: 4 },
  actionBtn: { flex: 1, paddingVertical: 8, borderRadius: 4, alignItems: 'center' },
  btnCheck: { backgroundColor: '#28A745' },
  btnEdit: { backgroundColor: '#FFC107' },
  btnDelete: { backgroundColor: '#DC3545' },
  btnTextAction: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});
