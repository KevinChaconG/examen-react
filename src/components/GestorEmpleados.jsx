import useEmpleado from "../hooks/useEmpleado";
import EmpleadosList from "./EmpleadosList";
import UseForm from "./useForm";

const GestorEmpleados = () => {
  const {
    empleados,
    loading,
    submitting,  
    error,
    formData,
    handleChange, 
    handleSubmit,
  } = useEmpleado();

  return (
    <div className="container mx-auto max-w-7xl px-4">
      <h1 className="text-5xl font-bold text-center text-gray-800 mb-10 tracking-tight">
        Gestión de Empleados
      </h1>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 border border-red-200">
          {error}
        </div>
      )}

      <UseForm
        formData={formData}
        handleInputChange={handleChange} 
        handleSubmit={handleSubmit}
        loading={loading}
        submitting={submitting}        
      />

      <EmpleadosList
        empleados={empleados} 
        loading={loading}
      />
    </div>
  );
};

export default GestorEmpleados;
