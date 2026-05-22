# Health Risk Checker Web Application

A beginner-friendly full-stack health risk screening prototype. It captures client vitals, executes rule-based tier assessments on the backend, and commits records to a flexible MongoDB Cloud environment.

## File Tree Structure
health-risk-checker/
├── public/
│   └── index.html      # Responsive Frontend Vitals Form & JavaScript Fetch Agent
├── server.js           # Production Express Framework Backend Engine & Mongoose Schema Mapping
└── package.json        # Dynamic Core Dependencies Manifest File

## Pre-requisites
- Node.js environment configured on your local runtime.
- A running cloud cluster instance on MongoDB Atlas.

## Getting Started Setup Guide

1. Extract the downloaded source package directory.
2. Navigate to the code workspace folder within a terminal shell:
   cd health-risk-checker
3. Run structural dependencies hydration:
   npm install
4. Establish environment credentials mappings:
   Open the 'server.js' file and modify the 'MONGO_URI' constant value to map to your explicit MongoDB Atlas Connection String credentials profile.
5. Boot up the local runtime engine:
   node server.js
6. View UI Interface:
   Direct a web browser target path to: http://localhost:3000
