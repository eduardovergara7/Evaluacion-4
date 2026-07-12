import { useState, useEffect } from "react";


export function useLocalstorage (clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const almacenado = window.localStorage.getItem(clave);
      return almacenado ? JSON.parse(almacenado) : valorInicial;
    } catch (error) {
      console.error("Error al leer LocalStorage:", error);
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(clave, JSON.stringify(valor));
    } catch (error) {
      console.error("Error al escribir en LocalStorage:", error);
    }
  }, [clave, valor]);

  return [valor, setValor];
}
