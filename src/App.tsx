/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceList from './components/ServiceList';
import ServiceEstimator from './components/ServiceEstimator';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';

export default function App() {
  // Global customization states, editable via the Header settings tab
  const [whatsappNumber, setWhatsappNumber] = useState('5511999999999');
  const [electricianName, setElectricianName] = useState('VoltService Elétrica');
  const [city, setCity] = useState('São Paulo');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-500 selection:text-slate-950 scroll-smooth antialiased">
      {/* Header component with customized parameters */}
      <Header 
        whatsappNumber={whatsappNumber}
        setWhatsappNumber={setWhatsappNumber}
        electricianName={electricianName}
        setElectricianName={setElectricianName}
        city={city}
        setCity={setCity}
      />

      {/* Hero Section */}
      <Hero 
        whatsappNumber={whatsappNumber}
        electricianName={electricianName}
        city={city}
      />

      {/* Main Services detailed presentation (Emergency vs. Residential) */}
      <ServiceList />

      {/* Interactive Budget Calculator & Request Form */}
      <ServiceEstimator 
        whatsappNumber={whatsappNumber}
        city={city}
      />

      {/* Quality Standards & Steps how it works */}
      <Features />

      {/* Client Testimonials and real case reviews */}
      <Testimonials />

      {/* Footer component with contact card */}
      <Footer 
        whatsappNumber={whatsappNumber}
        electricianName={electricianName}
        city={city}
      />

      {/* Sticky Quick-Action Floating Button */}
      <WhatsappButton 
        whatsappNumber={whatsappNumber}
        city={city}
      />
    </div>
  );
}
