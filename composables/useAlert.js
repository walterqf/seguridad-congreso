import Swal from "sweetalert2";
export default function useAlert() {
  const showSuccess = (text,textButtonConfirm) => {
    return Swal.fire({
      text,
      icon: "success",
      buttonsStyling: false,
      confirmButtonText:textButtonConfirm||"ok, entiendo!",
      heightAuto: false,
      customClass: {
        confirmButton: "v-btn v-btn--density-default v-btn--size-large v-btn--size-default v-btn--variant-flat v-theme--light bg-success text-white",
      },
    });
  };

  const showError = (text,textButtonConfirm) => {
    return Swal.fire({
        text,
        icon: "error",
        buttonsStyling: false,
        confirmButtonText:textButtonConfirm||"ok",
        heightAuto: false,
        customClass: {
          confirmButton: "v-btn v-btn--density-default v-btn--size-large v-btn--size-default v-btn--variant-flat v-theme--light bg-error text-white",
        },
    });
  };

  const showWarning = (text,textButtonConfirm) => {
    return Swal.fire({
        text,
        icon: "warning",
        buttonsStyling: false,
        confirmButtonText:textButtonConfirm||"ok, entiendo!",
        heightAuto: false,
        customClass: {
          confirmButton: "v-btn v-btn--density-default  v-btn--size-large v-btn--size-default v-btn--variant-flat v-theme--light bg-warning text-white",
        },
    });
  };

  const confirmarDelete = async ({ title = '¿Estás seguro?', text = 'Esta acción no se puede deshacer.', confirmButtonText = 'Sí, eliminar', cancelButtonText = 'Cancelar' } = {}) => {
    const result = await Swal.fire({
      title,
      text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e53935',
      cancelButtonColor: '#bdbdbd',
      confirmButtonText,
      cancelButtonText,
      reverseButtons: true,
      focusCancel: true,
      customClass: {
        confirmButton: "v-btn v-btn--density-default  v-btn--size-large v-btn--size-default v-btn--variant-flat v-theme--light bg-error text-white",
        cancelButton: "v-btn v-btn--density-default  v-btn--size-large v-btn--size-default v-btn--variant-text v-theme--light text-white",
      },
    })

    return result.isConfirmed
  }

  return { showSuccess, showError, showWarning,confirmarDelete };
}
