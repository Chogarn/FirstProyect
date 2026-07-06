export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center font-sans">
      <h1 className="text-2xl font-bold mb-6">Esta es mi App de Recetas Veganas</h1>
      <p>Todavia no tienes una cuenta? <a href="/register" className="text-blue-500 hover:underline">Registrate aquí</a></p>
    </div>
  );
}
