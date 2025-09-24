import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const API_URL = "https://674c84c054e1fca9290cd05f.mockapi.io/api/examen/empleado";

const useEmpleado = () => {
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(false);        
  const [submitting, setSubmitting] = useState(false);  
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    dni: "",
    direccion: "",
    email: "",
  });


  const successAlert = (mensaje) => Swal.fire({ title: mensaje, icon: "success" });
  const errorAlert   = (mensaje) => Swal.fire({ title: mensaje, icon: "error" });

  const abortRef = useRef(null);

  const fetchEmpleado = useCallback(async () => {
    setLoading(true);
    setError(null);

    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    try {
      const response = await axios.get(API_URL, { signal: abortRef.current.signal });
      setEmpleados(response.data);
    } catch (err) {
      if (axios.isCancel(err) || err.name === "CanceledError") return;
      setError("No se pudo cargar información. Intente de nuevo más tarde.");
      errorAlert("No se pudo cargar información. Intente de nuevo más tarde.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmpleado();
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, [fetchEmpleado]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!formData.name?.trim() || !formData.dni?.trim() || !formData.email?.trim()) {
      errorAlert("Nombre, DNI y Email son obligatorios.");
      return false;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    if (!emailOk) {
      errorAlert("Ingrese un email válido.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;  
    if (!validate()) return;

    setSubmitting(true);
    try {
      await axios.post(API_URL, {
        name: formData.name.trim(),
        dni: formData.dni.trim(),
        direccion: formData.direccion.trim(),
        email: formData.email.trim(),
      });
      successAlert("Empleado creado");
      setFormData({ name: "", dni: "", direccion: "", email: "" });
      await fetchEmpleado(); 
    } catch (err) {
      errorAlert("Error al guardar. Verifique los datos.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    empleados,
    loading,
    submitting,
    error,
    formData,
    setFormData, 
    handleChange,
    handleSubmit,
    fetchEmpleado, 
  };
};

export default useEmpleado;
