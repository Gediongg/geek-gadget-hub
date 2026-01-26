import { Smartphone, Cpu, Camera, Battery, Ruler, Monitor, Zap, Wifi, HardDrive, Layers } from "lucide-react";
import React from "react";
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra-real.png";

export const galaxyS25UltraData = {
  title: "Samsung Galaxy S25 Ultra",
  image: galaxyS25Ultra,
  alt: "Samsung Galaxy S25 Ultra smartphone",
  versusScore: 99,
  rank: "#2 in Best Phones",
  price: "$1,299",
  releaseDate: "January 2025",
  
  categoryScores: [
    {
      category: "Design",
      score: 92,
      description: "Premium titanium build",
      icon: React.createElement(Layers, { className: "w-5 h-5" }),
    },
    {
      category: "Display",
      score: 97,
      description: "Best-in-class AMOLED",
      icon: React.createElement(Monitor, { className: "w-5 h-5" }),
    },
    {
      category: "Performance",
      score: 98,
      description: "Snapdragon 8 Elite",
      icon: React.createElement(Cpu, { className: "w-5 h-5" }),
    },
    {
      category: "Camera",
      score: 96,
      description: "200MP system",
      icon: React.createElement(Camera, { className: "w-5 h-5" }),
    },
    {
      category: "Battery",
      score: 88,
      description: "5000mAh + 45W",
      icon: React.createElement(Battery, { className: "w-5 h-5" }),
    },
    {
      category: "Features",
      score: 95,
      description: "S Pen, Galaxy AI",
      icon: React.createElement(Zap, { className: "w-5 h-5" }),
    },
  ],
  
  keySpecs: [
    {
      label: "Screen Size",
      value: "6.9\" AMOLED",
      icon: React.createElement(Monitor, { className: "w-5 h-5" }),
    },
    {
      label: "RAM",
      value: "12GB",
      icon: React.createElement(Cpu, { className: "w-5 h-5" }),
    },
    {
      label: "Storage",
      value: "Up to 1TB",
      icon: React.createElement(HardDrive, { className: "w-5 h-5" }),
    },
    {
      label: "Battery",
      value: "5000 mAh",
      icon: React.createElement(Battery, { className: "w-5 h-5" }),
    },
    {
      label: "Weight",
      value: "218g",
      icon: React.createElement(Ruler, { className: "w-5 h-5" }),
    },
    {
      label: "Resolution",
      value: "3120 x 1440",
      icon: React.createElement(Monitor, { className: "w-5 h-5" }),
    },
    {
      label: "Pixel Density",
      value: "498 ppi",
      icon: React.createElement(Monitor, { className: "w-5 h-5" }),
    },
    {
      label: "Refresh Rate",
      value: "120Hz",
      icon: React.createElement(Zap, { className: "w-5 h-5" }),
    },
  ],
  
  pros: [
    "Best-in-class S Pen integration with pressure sensitivity and air gestures",
    "200MP camera with 5x optical zoom delivers exceptional detail",
    "Premium titanium frame with flat display design",
    "7 years of Android and security updates guaranteed",
    "Galaxy AI features transform productivity with real-time translation",
    "Snapdragon 8 Elite delivers desktop-class performance",
    "2600 nits peak brightness for outdoor visibility",
  ],
  
  cons: [
    "No charger included in the box",
    "Expensive starting price at $1,299",
    "Large and heavy at 218g",
    "Same 5000mAh battery as S24 Ultra",
    "S Pen silo slightly smaller than predecessor",
  ],
  
  overview: "The Samsung Galaxy S25 Ultra represents the pinnacle of Android smartphone technology in 2025. Built with a premium titanium frame and featuring Samsung's signature flat display design with refined corners, it offers improved ergonomics over its predecessor. The device is powered by the Qualcomm Snapdragon 8 Elite processor, delivering unprecedented performance for gaming, AI tasks, and multitasking. The 200MP camera system with advanced AI processing captures stunning photos in any lighting condition, while the integrated S Pen continues to set Samsung apart from competitors. With 7 years of guaranteed updates and comprehensive Galaxy AI features, the S25 Ultra is designed to be a long-term investment in mobile technology.",
  
  specCategories: [
    {
      title: "General",
      specs: [
        { label: "Brand", value: "Samsung" },
        { label: "Model", value: "Galaxy S25 Ultra" },
        { label: "Release Date", value: "January 2025" },
        { label: "Operating System", value: "Android 15 with One UI 7" },
        { label: "SIM Type", value: "Nano-SIM + eSIM" },
        { label: "Colors", value: "Titanium Black, Titanium Gray, Titanium Silver Blue, Titanium Violet" },
      ],
    },
    {
      title: "Display",
      specs: [
        { label: "Screen Size", value: "6.9 inches" },
        { label: "Display Type", value: "Dynamic AMOLED 2X" },
        { label: "Resolution", value: "3120 x 1440 pixels (QHD+)" },
        { label: "Pixel Density", value: "498 ppi" },
        { label: "Refresh Rate", value: "1-120Hz adaptive" },
        { label: "Peak Brightness", value: "2600 nits" },
        { label: "HDR Support", value: "HDR10+" },
        { label: "Protection", value: "Corning Gorilla Glass Armor 2" },
        { label: "Features", value: "Always-On Display, Vision Booster" },
      ],
    },
    {
      title: "Processor & Memory",
      specs: [
        { label: "Processor", value: "Qualcomm Snapdragon 8 Elite" },
        { label: "CPU", value: "Octa-core (2x4.32 GHz + 6x3.53 GHz)" },
        { label: "GPU", value: "Adreno 830" },
        { label: "Process Technology", value: "3nm" },
        { label: "RAM", value: "12GB LPDDR5X" },
        { label: "Storage Options", value: "256GB / 512GB / 1TB" },
        { label: "Storage Type", value: "UFS 4.0" },
        { label: "Expandable Storage", value: "No" },
      ],
    },
    {
      title: "Camera System",
      specs: [
        { label: "Main Camera", value: "200MP, f/1.7, OIS, Laser AF" },
        { label: "Telephoto (5x)", value: "50MP, f/3.4, OIS" },
        { label: "Telephoto (3x)", value: "10MP, f/2.4, OIS" },
        { label: "Ultra Wide", value: "12MP, f/2.2, 120° FOV" },
        { label: "Front Camera", value: "12MP, f/2.2, AF" },
        { label: "Video Recording", value: "8K@30fps, 4K@120fps" },
        { label: "Camera Features", value: "ProVisual Engine, Nightography, Space Zoom 100x" },
        { label: "Flash", value: "LED Flash" },
      ],
    },
    {
      title: "Battery & Charging",
      specs: [
        { label: "Battery Capacity", value: "5000 mAh" },
        { label: "Battery Type", value: "Li-Ion (non-removable)" },
        { label: "Wired Charging", value: "45W Super Fast Charging" },
        { label: "Wireless Charging", value: "25W Fast Wireless Charging 2.0" },
        { label: "Reverse Wireless", value: "4.5W Wireless PowerShare" },
        { label: "Charger Included", value: "No" },
      ],
    },
    {
      title: "Connectivity",
      specs: [
        { label: "5G", value: "Sub-6GHz + mmWave" },
        { label: "Wi-Fi", value: "Wi-Fi 7 (802.11be)" },
        { label: "Bluetooth", value: "5.4 with LE Audio" },
        { label: "NFC", value: "Yes" },
        { label: "UWB", value: "Yes" },
        { label: "USB", value: "USB Type-C 3.2" },
        { label: "GPS", value: "GPS, GLONASS, Galileo, BDS" },
        { label: "Satellite", value: "Yes (emergency SOS)" },
      ],
    },
    {
      title: "Design & Build",
      specs: [
        { label: "Dimensions", value: "162.8 x 77.6 x 8.2 mm" },
        { label: "Weight", value: "218g" },
        { label: "Frame Material", value: "Titanium Grade 4" },
        { label: "Back Material", value: "Corning Gorilla Glass Armor 2" },
        { label: "Water Resistance", value: "IP68 (6m for 30 min)" },
        { label: "S Pen", value: "Included (built-in)" },
        { label: "S Pen Features", value: "Bluetooth, Air Actions, 4096 pressure levels" },
      ],
    },
    {
      title: "Audio",
      specs: [
        { label: "Speakers", value: "Stereo speakers by AKG" },
        { label: "Dolby Atmos", value: "Yes" },
        { label: "3.5mm Jack", value: "No" },
        { label: "Audio Codec", value: "32-bit/384kHz audio" },
      ],
    },
    {
      title: "Software & AI",
      specs: [
        { label: "Galaxy AI", value: "Live Translate, Circle to Search, Chat Assist" },
        { label: "Photo AI", value: "Generative Edit, Portrait Studio, Slow-mo" },
        { label: "Productivity", value: "Note Assist, Transcript Assist" },
        { label: "Update Support", value: "7 years OS updates, 7 years security" },
        { label: "Samsung DeX", value: "Yes" },
        { label: "Knox Security", value: "Samsung Knox Vault" },
      ],
    },
    {
      title: "Sensors",
      specs: [
        { label: "Fingerprint", value: "Ultrasonic (under display)" },
        { label: "Face Recognition", value: "Yes" },
        { label: "Accelerometer", value: "Yes" },
        { label: "Gyroscope", value: "Yes" },
        { label: "Barometer", value: "Yes" },
        { label: "Proximity", value: "Yes" },
        { label: "Light Sensor", value: "Yes" },
      ],
    },
  ],
};
