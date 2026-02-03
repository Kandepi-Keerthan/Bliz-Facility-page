
"use client";

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from '@/lib/constants';

export const FAQSection = () => {
  return (
    <section id="faq" className="py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground mb-4">Support</h2>
          <h3 className="text-5xl font-black tracking-tight">FREQUENTLY ASKED.</h3>
        </div>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {FAQS.map((faq, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-2xl px-6 bg-card">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
