
"use client";

import React from 'react';

export const NutritionFacts = () => {
  return (
    <section id="nutrition" className="py-32 bg-secondary/30 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.5em] text-muted-foreground mb-4">Integrity</h2>
          <h3 className="text-5xl font-black tracking-tight">TRANSPARENCY IN EVERY CAN.</h3>
        </div>
        
        <div className="w-full max-w-sm bg-background border-2 border-primary p-6 rounded-none font-mono">
          <h4 className="text-3xl font-black border-b-8 border-primary pb-1">Nutrition Facts</h4>
          <p className="text-sm py-1 border-b">1 serving per container</p>
          <div className="flex justify-between items-end border-b-4 border-primary pb-1">
            <span className="text-lg font-bold">Serving size</span>
            <span className="text-lg font-bold">12 fl oz (355mL)</span>
          </div>
          <div className="flex justify-between items-end border-b-2 border-primary py-2">
            <span className="text-sm font-black">Amount per serving</span>
            <span className="text-2xl font-black">Calories 15</span>
          </div>
          <div className="text-right text-xs py-1 border-b">% Daily Value*</div>
          {[
            { label: 'Total Fat', val: '0g', dv: '0%' },
            { label: 'Sodium', val: '25mg', dv: '1%' },
            { label: 'Total Carbohydrate', val: '4g', dv: '1%' },
            { label: 'Total Sugars', val: '0g', dv: '' },
            { label: 'Protein', val: '0g', dv: '0%' },
          ].map((item, idx) => (
            <div key={idx} className="flex justify-between py-1 border-b">
              <span><span className="font-black">{item.label}</span> {item.val}</span>
              <span className="font-black">{item.dv}</span>
            </div>
          ))}
          <p className="text-[10px] pt-4 italic">
            * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.
          </p>
        </div>
      </div>
    </section>
  );
};
