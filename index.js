import { registerRootComponent } from 'expo';
import { Text, TextInput } from 'react-native';
import App from './App';

/**
 * CONFIGURACIÓN MAESTRA DE RESPONSIVIDAD
 * 
 * Muchos errores de "deformación" ocurren porque el usuario tiene 
 * el tamaño de fuente del sistema (Android/iOS) en "Grande" o "Extra Grande".
 * Esto empuja los componentes y hace que se salgan de la pantalla.
 * 
 * Con este código bloqueamos el escalado de fuente para que tu diseño
 * se mantenga exacto como lo programaste.
 */

// 1. Bloquear escalado de texto globalmente
if (Text.defaultProps) {
  Text.defaultProps.allowFontScaling = false;
} else {
  Text.defaultProps = {};
  Text.defaultProps.allowFontScaling = false;
}

// 2. Bloquear escalado en inputs globalmente
if (TextInput.defaultProps) {
  TextInput.defaultProps.allowFontScaling = false;
} else {
  TextInput.defaultProps = {};
  TextInput.defaultProps.allowFontScaling = false;
}

// Registrar el componente raíz
registerRootComponent(App);