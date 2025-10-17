import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BlogPostPostyfy } from '../components/BlogPostPostyfy';

export default function BlogGenerator() {
  // Aquí podrías obtener la apiKey del usuario si la tienes almacenada
  // const apiKey = getUserApiKey();
  
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <main className="py-16 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">
            <span className="gradient-text">Generador de Blogs</span>
          </h1>
          
          <BlogPostPostyfy />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
