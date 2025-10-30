'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

type Project = {
  id: string;
  name: string;
  objective: string;
  finalDate: string;
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Estado dos projetos
  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      name: 'Website Corporativo',
      objective: 'Criar site da empresa',
      finalDate: '2024-12-31'
    },
    {
      id: '2', 
      name: 'App Mobile',
      objective: 'Desenvolver aplicativo',
      finalDate: '2024-11-15'
    }
  ]);

  return (
    <html lang="pt-BR">
      <body className="flex h-screen bg-gray-100">
        {/* Overlay para mobile */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-[#73A1D2] text-white flex flex-col transform transition-transform duration-300
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:hidden'}
        `}>
          {/* Logo */}
          <div className="p-6 border-b border-blue-400 flex justify-between items-center">
            <h1 className="text-2xl font-bold font-[Irish_Grover]">
              Jeito Certo
            </h1>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden text-white hover:text-blue-100 text-xl"
            >
              ✕
            </button>
          </div>

          {/* Botão Criar Projeto */}
          <div className="p-4">
            <button 
              onClick={() => {
                setIsSidebarOpen(false);
                router.push('/create-project');
              }}
              className="w-full bg-white text-[#73A1D2] py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-md"
            >
              + Criar Projeto
            </button>
          </div>

          {/* Lista de Projetos */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              <h3 className="text-sm font-semibold text-blue-100 uppercase tracking-wider mb-3">
                MEUS PROJETOS
              </h3>
              <div className="space-y-3">
                {projects.map(project => (
                  <button
                    key={project.id}
                    onClick={() => {
                      setIsSidebarOpen(false);
                      router.push(`/dashboard/${project.id}`);
                    }}
                    className={`w-full text-left p-4 rounded-lg transition ${
                      pathname.includes(project.id) 
                        ? 'bg-white text-[#73A1D2] shadow-md' 
                        : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                    }`}
                  >
                    <div className="font-medium text-lg">{project.name}</div>
                    <div className="text-sm opacity-90 mt-1">
                      {project.objective}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Navbar ORIGINAL */}
          <header className="bg-[#73A1D2] shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-20">
                {/* Botão Projetos no Lado Esquerdo */}
                <div className="flex items-center">
                  <button 
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="flex items-center space-x-2 bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition"
                  >
                    <span>☰</span>
                    <span>Projetos</span>
                  </button>
                </div>

                {/* Logo Centralizado */}
                <div className="flex items-center justify-center flex-1">
                  <h1 className="text-4xl font-bold text-white font-[Irish_Grover]">
                    Jeito Certo
                  </h1>
                </div>

                {/* User Menu */}
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#73A1D2] font-bold text-lg shadow-md">
                      U
                    </div>
                    <span className="text-white font-medium">Usuário</span>
                  </div>
                  <button 
                    onClick={() => router.push('/')}
                    className="bg-white text-[#73A1D2] px-6 py-2 rounded-lg hover:bg-gray-100 transition font-medium shadow-md"
                  >
                    Sair
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Conteúdo das Páginas */}
          <div className="flex-1 overflow-y-auto bg-[#9AC0E9]">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}