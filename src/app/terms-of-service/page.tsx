"use client";

import React from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ShieldAlert, Truck, RotateCcw, CreditCard, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      
      <main className="pt-32 pb-24 px-6 sm:px-12">
        <div className="max-w-4xl mx-auto space-y-16">
          
          <div className="space-y-6">
            <Link href="/">
              <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-primary transition-colors">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-none">
              Terms of <br/><span className="text-primary/40">Service.</span>
            </h1>
            <p className="text-muted-foreground text-lg sm:text-xl font-medium max-w-2xl">
              Anu Enterprises (Bliz) operates on a foundation of integrity and transparency. By purchasing our products, you agree to the following terms.
            </p>
          </div>

          <div className="grid gap-8">
            {/* Credit Policy */}
            <div className="bg-card border border-white/5 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Payment & Credit</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                All business transactions with Anu Enterprises are strictly on a <span className="text-white font-bold">non-credit basis</span>. Payments must be cleared in full at the time of order confirmation or upon collection/delivery, as per the specific agreement made during the purchase.
              </p>
            </div>

            {/* Return Policy */}
            <div className="bg-card border border-white/5 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                  <RotateCcw className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Returns & Replacements</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                We take immense pride in our quality control. Returns or replacements are <span className="text-white font-bold">only accepted</span> in the case of verifiable manufacturing defects. Any such issues must be reported immediately upon receipt. General returns or replacements for non-defective items are not permitted once the product has been accepted and the seal is broken.
              </p>
            </div>

            {/* Delivery Policy */}
            <div className="bg-card border border-white/5 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                  <Truck className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Logistics & Collection</h2>
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  By default, Anu Enterprises does not provide a standard delivery service. All customers are expected to <span className="text-white font-bold">personally collect their orders from our facility</span> in Somangalam, Chennai.
                </p>
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                  <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Optional Delivery</p>
                  <p className="text-muted-foreground leading-relaxed">
                    In specific instances where delivery is requested and agreed upon, <span className="text-white font-bold">additional transportation charges will apply</span>. These charges are calculated based on distance, labor, and order volume, and must be settled as part of the total order cost.
                  </p>
                </div>
              </div>
            </div>

            {/* Order Acceptance */}
            <div className="bg-card border border-white/5 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                  <ClipboardCheck className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Order Acceptance</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Once an order is collected or delivered and the invoice is signed, the product is considered accepted in good condition. Customers are advised to inspect the packaging and seals at the time of handover.
              </p>
            </div>

            {/* Regulatory Compliance */}
            <div className="bg-card border border-white/5 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Quality Assurance</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Our products are bottled under the highest safety standards in compliance with FSSAI and ISI regulations. Anu Enterprises reserves the right to refuse service or supply if any of the above terms are not adhered to by the purchaser.
              </p>
            </div>
          </div>

          <div className="pt-12 text-center">
            <p className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-30">
              Last Updated: {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
