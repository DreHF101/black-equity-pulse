
import React from 'react';
import ContactHero from '@/components/contact/ContactHero';
import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';
import ContactStats from '@/components/contact/ContactStats';
import ContactCharts from '@/components/contact/ContactCharts';
import ContactTable from '@/components/contact/ContactTable';
import ContactMap from '@/components/contact/ContactMap';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <ContactHero />
      
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <ContactForm />
          <ContactInfo />
        </div>
        
        <ContactStats />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <ContactCharts />
          <ContactTable />
        </div>
        
        <ContactMap />
      </div>
    </div>
  );
};

export default Contact;
