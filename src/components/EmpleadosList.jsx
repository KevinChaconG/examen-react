const EmpleadosList = ({ empleados, loading }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Lista de Empleados
      </h2>

      {loading && (
        <div className="text-center text-gray-500 mb-4">
          Cargando empleados...
        </div>
      )}

      {!loading && empleados?.length === 0 && (
        <div className="text-center text-gray-500 mb-6">
          Aún no hay empleados registrados.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {empleados?.map((empleado) => {
          const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
            empleado.name || "Empleado"
          )}&background=10b981&color=ffffff&bold=true`; 

          return (
            <div
              key={empleado.id}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="flex flex-col items-center space-y-3">
                <img
                  src={avatarUrl}
                  alt={empleado.name || "Empleado"}
                  className="w-20 h-20 rounded-full object-cover"
                  loading="lazy"
                />
                <h3 className="text-xl font-bold text-center">
                  {empleado.name || "Sin nombre"}
                </h3>
              </div>

              <div className="mt-4 text-sm text-gray-700 space-y-1">
                <p><span className="font-semibold">DNI:</span> {empleado.dni || "—"}</p>
                <p><span className="font-semibold">Dirección:</span> {empleado.direccion || "—"}</p>
                <p className="truncate"><span className="font-semibold">Email:</span> {empleado.email || "—"}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EmpleadosList;
