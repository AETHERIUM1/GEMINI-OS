
import React from 'react';

export interface AppDefinition {
  name: string;
  icon: React.FC<{ className?: string }>;
  component: React.FC<any>;
}

export interface WindowInstance {
  id: string;
  appId: string;
  deskId: number;
  title: string;
  Icon: React.FC<{ className?: string }>;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  isMinimized: boolean;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface Desk {
  id: number;
  name: string;
}
