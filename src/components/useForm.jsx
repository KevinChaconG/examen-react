const UseForm = ({
  formData,
  handleInputChange,
  handleSubmit,
  loading,
  submitting,       
}) => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-2xl mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        Añadir Empleado
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 mb-2" htmlFor="name">
            Nombre Empleado
          </label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600"
            required
            autoComplete="name"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2" htmlFor="dni">
            DNI
          </label>
          <input
            id="dni"
            type="text"
            name="dni"
            value={formData.dni}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600"
            required
            autoComplete="off"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2" htmlFor="direccion">
            Dirección
          </label>
          <input
            id="direccion"
            type="text"
            name="direccion"
            value={formData.direccion}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600"
            required
            autoComplete="street-address"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-2" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600"
            required
            autoComplete="email"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-green-600 text-white font-semibold shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600"
            disabled={loading || submitting}
          >
            {submitting ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UseForm;
