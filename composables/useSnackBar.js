// import { useLoadingStore } from '~/store/loading'; // Corregida la ruta
import { useSnackbarStore } from "~/store/snackbar";
export default function useSnackBar() {
  const snackbar = useSnackbarStore();
  const show = (mensaje, type) =>{
    snackbar.showSnackbar(mensaje, type);
  };
  return { show };
}
