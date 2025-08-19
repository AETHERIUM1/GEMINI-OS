import React from 'react';

interface PersonalizationProps {
  setWallpaper: (url: string) => void;
}

const wallpaperCategories = [
  {
    name: 'AI Futuristic Backgrounds',
    wallpapers: [
      { name: 'Cyber City', url: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1920' },
      { name: 'Neural Network', url: 'https://images