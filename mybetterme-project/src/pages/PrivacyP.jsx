const PrivacyP = () => {
  return (
    <div className="max-w-5xl mt-20 mx-auto px-6 sm:px-8 md:px-10 py-12 sm:mb-10 md:mb-[500px] lg:mb-[540px] xl:mb-10">
      <h1 className="text-3xl text-center font-bold text-paleta2 mb-6">Política de Privacidad</h1>

      <p className="text-gray-700 mb-4">
        En <strong>MyBetterMe</strong>, nos comprometemos a proteger tu información personal y garantizar tu privacidad. Esta política detalla qué datos recopilamos, con qué propósito lo hacemos y cómo podés ejercer control sobre tu información.
      </p>

      <h2 className="text-xl font-semibold text-paleta2 mt-6 mb-2">1. Información que recopilamos</h2>
      <ul className="list-disc list-inside text-gray-700 space-y-1">
        <li>Correo electrónico, necesario para el envío de recordatorios y notificaciones.</li>
        <li>Nombre y primer apellido, requeridos para la personalización de la experiencia.</li>
        <li>Segundo apellido, opcional.</li>
        <li>Datos relacionados con tus hábitos, incluyendo nombre del hábito, categoría y frecuencia de seguimiento.</li>
      </ul>

      <h2 className="text-xl font-semibold text-paleta2 mt-6 mb-2">2. Uso de la información</h2>
      <p className="text-gray-700 mb-4">
        La información recopilada se utiliza exclusivamente con fines funcionales dentro de la plataforma, como enviar recordatorios personalizados, generar métricas de progreso y facilitar la personalización de la interfaz.
      </p>
      <p className="text-gray-700">
        <strong>No compartimos tu información personal con terceros.</strong>
      </p>

      <h2 className="text-xl font-semibold text-paleta2 mt-6 mb-2">3. Tus derechos y control de datos</h2>
      <p className="text-gray-700">
        Tenés derecho a acceder, rectificar o eliminar tus datos personales en cualquier momento. Para ejercer estos derechos, puedes comunicarte con nuestro equipo a través del correo electrónico <span className="underline">soporte@mybetterme.app</span>.
      </p>

      <p className="mt-6 text-sm text-gray-500">
        Última actualización: 15 de mayo, 2025.
      </p>
    </div>
  );
};

export default PrivacyP;
