export default function useRules() {
	const required = (v) => !!v || "Este campo es obligatorio";
	const minLength = (length) => (v) =>
	  (v && v.length >= length) || `Debe tener al menos ${length} caracteres`;
	const maxLength = (length) => (v) =>
	  (v && v.length <= length) || `No puede tener más de ${length} caracteres`;
	const email = (v) =>
	  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Debe ser un correo válido";
	const number = (v) => (!!v && !isNaN(Number(v))) || "Debe ser un número";	  
	const positiveNumber = (v) =>
	  (Number(v) > 0 && !isNaN(Number(v))) || "Debe ser un número positivo";
	const match = (valueToMatch, errorMsg = "Los valores no coinciden") => (v) =>
	  v === valueToMatch || errorMsg;
	const cui = (v) =>  /^\d{13}$/.test(v) || "El CUI debe tener  13 dígitos numéricos";
	return { required, minLength, maxLength, email, number, positiveNumber, match,cui };
  }
  
