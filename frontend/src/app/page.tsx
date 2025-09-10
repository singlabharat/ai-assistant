// Main Page - AI Calendar Assistant
// This is the home page that displays our calendar and chatbot components

import React from 'react';
import Calendar from '../components/Calendar';
import Bot from '../components/Bot';

export default function Home() {
  return (
    <>
      {/* Full screen background image */}
      <div className='bg-image'></div>

      {/* Main content with glassmorphism layout */}
      <div className='min-h-screen relative z-10 p-8'>
        {/* Header */}
        <header className='text-center mb-12'>
          <h1 className='text-5xl font-bold text-white mb-4 drop-shadow-2xl'>
            AI Calendar Assistant
          </h1>
          <p className='text-xl text-white/80 drop-shadow-lg'>
            Manage your schedule with natural language
          </p>
        </header>

        {/* Two-column layout for calendar and chatbot */}
        <main className='grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto'>
          {/* Calendar section */}
          <section className='glass-card'>
            <Calendar />
          </section>

          {/* Chatbot section */}
          <section className='glass-card'>
            <Bot />
          </section>
        </main>
      </div>
    </>
  );
}
