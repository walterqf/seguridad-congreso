import { useLoadingStore } from '~/store/loading'; // Corregida la ruta
export default function useLoading() {
  const loadingStore = useLoadingStore();
  const show = () =>{
    loadingStore.show();
  };
  const hide = () => loadingStore.hide();

  return { show, hide };
}
