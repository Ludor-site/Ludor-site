import Header from "./components/Header";
import Footer from "./components/Footer";




export default function App() {
  return (
    <div>
      <Header />
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <img
  src="/ludor-logo.png"
  alt="Logo LUDOR"
  style={{ width: "128px" }}
  className="w-32 mx-auto my-4"
/>

        />
        <h1 className="text-3xl font-bold">Bienvenido a LUDOR</h1>
      </main>  {/* 👈 ESTA línea faltaba en tu archivo */}
      <Footer />
    </div>
  );
}
