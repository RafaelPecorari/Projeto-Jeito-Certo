import Image from "next/image";
import LoginForm from "../components/LoginForm";

export default function Home() {
  return (
    <main className="flex flex-col md:flex-row min-h-screen">
      {/* Lado esquerdo (azul, login) */}
      <section className="md:w-1/2 w-full bg-[#9AC0E9] flex flex-col justify-center items-center px-6 sm:px-8 lg:px-10 py-8 md:py-0">
        <div className="max-w-md w-full text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#ffffff] font-[Irish_Grover]">
            Jeito Certo
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-gray-700 mt-4 sm:mt-6">
            Seja bem-vindo ao <strong>Jeito Certo</strong>, seu companheiro organizacional.
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif mt-6 sm:mt-8 lg:mt-10 mb-4">Login</h2>

          <LoginForm />
        </div>
      </section>

      {/* Lado direito (imagens) - RESPONSIVO */}
      <section className="md:w-1/2 w-full flex justify-center items-center relative py-8 md:py-10">
        <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] flex justify-center items-center">
          {/* MULHER (atrás) */}
          <Image
            src="/image/mocaNotebook.png"
            alt="Mulher com notebook"
            width={600}
            height={600}
            className="relative z-10 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[500px] xl:h-[500px] 2xl:w-[600px] 2xl:h-[600px]"
          />

          {/* KANBAN (na frente) */}
          <Image
            src="/image/image.png"
            alt="Painel kanban"
            width={450}
            height={300}
            className="absolute z-20 w-32 h-20 sm:w-40 sm:h-24 md:w-48 md:h-28 lg:w-56 lg:h-32 xl:w-64 xl:h-36 2xl:w-[450px] 2xl:h-[300px] bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 lg:bottom-10 lg:right-10 xl:bottom-12 xl:right-12"
          />
        </div>
      </section>
    </main>
  );
}