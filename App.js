import React, { useState, useEffect } from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { db, auth } from './src/config/firebase'; 
import { collection, addDoc, onSnapshot, query, where, doc, deleteDoc, updateDoc } from 'firebase/firestore'; 
import { signOut } from 'firebase/auth'; 

// Importación modular de componentes
import Login from './src/components/login'; 
import FormCliente from './src/components/FormCliente';
import FormOrden from './src/components/FormOrden';
import FormFinanzas from './src/components/FormFinanzas';
import ListaOrdenes from './src/components/ListaOrdenes';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [ordenes, setOrdenes] = useState([]);
  const [tabActiva, setTabActiva] = useState('formulario');
  const [idEdicion, setIdEdicion] = useState(null);

  // Estados modulares estructurados (Entidades)
  const [cliente, setCliente] = useState({ nombre: '', telefono: '', direccion: '', correo: '' });
  const [orden, setOrden] = useState({ artefacto: 'Lavadora', danio: '', mantenimiento: 'Semestral' });
  const [cotizacion, setCotizacion] = useState('');
  const [gastos, setGastos] = useState('');

  const ganancia = (Number(cotizacion) || 0) - (Number(gastos) || 0);

  // Escuchar estado de autenticación de Firebase
  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        setOrdenes([]); 
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // Filtro relacional en la nube por usuario técnico activo
  useEffect(() => {
    if (!isAuthenticated || !auth.currentUser) return;

    const q = query(
      collection(db, "ordenes_mantenimiento"),
      where("tecnicoId", "==", auth.currentUser.uid) 
    );
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const listaTemporal = [];
      querySnapshot.forEach((doc) => {
        listaTemporal.push({ id: doc.id, ...doc.data() });
      });
      setOrdenes(listaTemporal);
    }, (error) => {
      console.log("Error en firestore snapshot: ", error);
    });

    return () => unsubscribe();
  }, [isAuthenticated]);

  const handleCerrarSesion = async () => {
    try {
      await signOut(auth);
      setIdEdicion(null);
      setTabActiva('formulario');
      alert("Sesión finalizada.");
    } catch (err) {
      alert("Error al cerrar sesión: " + err.message);
    }
  };

  const handleGuardarProyecto = async () => {
    if (!cliente.nombre || !cliente.telefono || !orden.danio) {
      alert("Por favor rellene los campos obligatorios (*)");
      return;
    }

    try {
      const segundosEspera = orden.mantenimiento === 'Semestral' ? 10 : 20;
      const fechaRecordatorio = new Date();
      fechaRecordatorio.setSeconds(fechaRecordatorio.getSeconds() + segundosEspera);
      
      const nombreCliente = cliente.nombre;
      const tipoArtefacto = orden.artefacto;

      const datosInyeccion = {
        tecnicoId: auth.currentUser.uid, 
        cliente,
        orden: { ...orden, estadoAlerta: orden.mantenimiento === 'Correctivo de emergencia' ? 'Vencido' : 'Vigente' },
        finanzas: { cotizacion: Number(cotizacion), gastos: Number(gastos), ganancia }
      };

      if (idEdicion) {
        await updateDoc(doc(db, "ordenes_mantenimiento", idEdicion), datosInyeccion);
        alert("¡La orden se actualizó correctamente!");
        setIdEdicion(null);
      } else {
        datosInyeccion.proximoRecordatorio = fechaRecordatorio;
        await addDoc(collection(db, "ordenes_mantenimiento"), datosInyeccion);

        alert(`¡Sincronizado con éxito!\n\nRecordatorio activo para dentro de ${segundosEspera} segundos.`);
        
        setTimeout(() => {
          alert(`ALERTA WHITETASK:\n¡Es hora del mantenimiento preventivo de la máquina (${tipoArtefacto}) de ${nombreCliente}!`);
        }, segundosEspera * 1000);
      }

      setCliente({ nombre: '', telefono: '', direccion: '', correo: '' });
      setOrden({ artefacto: 'Lavadora', danio: '', mantenimiento: 'Semestral' });
      setCotizacion(''); setGastos('');
      setTabActiva('lista');
    } catch (err) {
      alert("Error en Firebase: " + err.message);
    }
  };

  const handleCompletarOrden = async (id) => {
    try {
      await updateDoc(doc(db, "ordenes_mantenimiento", id), {
        "orden.estadoAlerta": "Completado"
      });
      alert("¡Mantenimiento archivado como realizado!");
    } catch (err) { alert(err.message); }
  };

  const handleCargarEdicion = (item) => {
    setIdEdicion(item.id);
    setCliente(item.cliente);
    setOrden(item.orden);
    setCotizacion(item.finanzas?.cotizacion || '');
    setGastos(item.finanzas?.gastos || item.finanzas?.gasto || '');
    setTabActiva('formulario');
  };

  const handleEliminarOrden = async (id) => {
    if (confirm("¿Estás seguro de eliminar permanentemente esta orden del historial?")) {
      try {
        await deleteDoc(doc(db, "ordenes_mantenimiento", id));
        alert("Orden removida de la base de datos.");
      } catch (err) { alert(err.message); }
    }
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <View style={styles.mainWrapper}>
      <View style={styles.headerContainer}>
        <View style={styles.navBar}>
          <TouchableOpacity style={[styles.navButton, tabActiva === 'formulario' && styles.navButtonActive]} onPress={() => setTabActiva('formulario')}>
            <Text style={[styles.navText, tabActiva === 'formulario' && styles.navTextActive]}>
              {idEdicion ? "✏️ Editando Orden" : "🛠️ Nueva Orden"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.navButton, tabActiva === 'lista' && styles.navButtonActive]} onPress={() => setTabActiva('lista')}>
            <Text style={[styles.navText, tabActiva === 'lista' && styles.navTextActive]}>📋 Ver Lista</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutHeaderBtn} onPress={handleCerrarSesion}>
          <Text style={styles.logoutHeaderBtnTxt}>Salir</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.mainHeader}>Lista de Tareas del Técnico</Text>
        <Text style={styles.userSub}>Ingresó el Técnico: {auth.currentUser?.email}</Text>
        
        {tabActiva === 'formulario' ? (
          <View>
            <FormCliente datos={cliente} setDatos={setCliente} />
            <FormOrden datos={orden} setDatos={setOrden} />
            <FormFinanzas cotizacion={cotizacion} gastos={gastos} setCotizacion={setCotizacion} setGastos={setGastos} ganancia={ganancia} />

            <TouchableOpacity style={[styles.saveBtn, idEdicion && { backgroundColor: '#FFC107' }]} onPress={handleGuardarProyecto}>
              <Text style={[styles.saveBtnTxt, idEdicion && { color: '#333' }]}>
                {idEdicion ? "Guardar Cambios" : "Guardar Orden"}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ListaOrdenes 
            ordenes={ordenes} 
            onEliminar={handleEliminarOrden}
            onCompletar={handleCompletarOrden}
            onEditar={handleCargarEdicion}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: '#f4f6f9' },
  headerContainer: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#e0e0e0', maxWidth: 500, width: '100%', alignSelf: 'center', alignItems: 'center', paddingRight: 10 },
  navBar: { flexDirection: 'row', flex: 1 },
  navButton: { flex: 1, paddingVertical: 15, alignItems: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent' },
  navButtonActive: { borderBottomColor: '#007BFF' },
  navText: { fontSize: 14, fontWeight: 'bold', color: '#666' },
  navTextActive: { color: '#007BFF' },
  logoutHeaderBtn: { backgroundColor: '#f0f0f0', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4, borderWidth: 1, borderColor: '#ddd' },
  logoutHeaderBtnTxt: { fontSize: 13, fontWeight: 'bold', color: '#555' },
  container: { padding: 16, maxWidth: 500, alignSelf: 'center', width: '100%' },
  mainHeader: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 10, marginBottom: 4, color: '#333' },
  userSub: { fontSize: 13, color: '#666', textAlign: 'center', marginBottom: 15, fontStyle: 'italic' },
  saveBtn: { backgroundColor: '#28A745', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10, marginBottom: 20 },
  saveBtnTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
