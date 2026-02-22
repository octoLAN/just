import React from 'react';

// wie gut ich was kann
export interface Skill {
  name: string;
  level: number; // 1 bis 5 sterne
  fullMark: number;
}

// was ich anbiete
export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

// warum beides zusammen geil ist
export interface SynergyItem {
  area: string;
  function: string;
}

// schritt für schritt
export interface ProcessStep {
  title: string;
  description: string;
  stepNumber: number;
}