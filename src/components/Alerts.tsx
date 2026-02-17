/* eslint-disable @typescript-eslint/no-explicit-any */
import Swal from 'sweetalert2';
import { useTheme } from '../context/ThemeContext';

// Hook para alertas con tema
export const useAlerts = () => {
  const { theme } = useTheme();
  
  // Colores del ThemeProvider
  const background = theme === 'dark' ? '#242424' : '#f5f5f5';
  const color = theme === 'dark' ? '#ffffff' : '#213547';
  
  const successAlert = (message: string, title: string = '¡Éxito!') => {
    return Swal.fire({
      icon: 'success',
      title,
      text: message,
      background,
      color,
      iconColor: '#4caf50',
      confirmButtonColor: '#4caf50',
      confirmButtonText: 'Entendido',
      timer: 3000,
      timerProgressBar: true,
      position: 'top-end',
      toast: true,
      showCloseButton: true,
      customClass: {
        container: 'swal-high-zindex'
      }
    });
  };

  const warningAlert = (message: string, title: string = 'Atención') => {
    return Swal.fire({
      icon: 'warning',
      title,
      text: message,
      background,
      color,
      iconColor: '#ff9800',
      confirmButtonColor: '#ff9800',
      confirmButtonText: 'Entendido',
      timer: 6000,
      timerProgressBar: true,
      position: 'top-end',
      toast: true,
      showCloseButton: true,
      customClass: {
        container: 'swal-high-zindex'
      }
    });
  };

  const errorAlert = (message: string, title: string = 'Error') => {
    return Swal.fire({
      icon: 'error',
      title,
      text: message,
      background,
      color,
      iconColor: '#f44336',
      confirmButtonColor: '#f44336',
      confirmButtonText: 'Entendido',
      timer: 6000,
      timerProgressBar: true,
      position: 'top-end',
      toast: true,
      showCloseButton: true,
      customClass: {
        container: 'swal-high-zindex'
      }
    });
  };

  const confirmationAlert = (
    message: string, 
    title: string = '¿Estás seguro?',
    confirmText: string = 'Sí, confirmar',
    cancelText: string = 'Cancelar'
  ) => {
    return Swal.fire({
      icon: 'question',
      title,
      text: message,
      background,
      color,
      iconColor: '#ff9800',
      showCancelButton: true,
      confirmButtonColor: '#4caf50',
      cancelButtonColor: '#f44336',
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      reverseButtons: true,
      focusCancel: true,
      allowOutsideClick: false,
      customClass: {
        container: 'swal-high-zindex'
      }
    });
  };

  return { successAlert, warningAlert, errorAlert, confirmationAlert };
};

