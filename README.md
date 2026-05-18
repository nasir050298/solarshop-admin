# SolarShop Admin — Solar Products E-commerce Dashboard

SolarShop Admin is a professional full-stack solar products e-commerce admin dashboard for managing solar panels, inverters, lithium batteries, charge controllers, dealer orders, installations, warranty claims, quotations, customer records, inventory, and renewable-energy business analytics.

## Features

- Role-based demo login for Admin, Sales Manager, Inventory Manager, Technician, and Dealer Manager
- Solar product management for panels, inverters, batteries, charge controllers, and accessories
- Solar inventory and warehouse stock monitoring
- Dealer and customer order management
- Installation request tracking with technician assignment
- Warranty and serial number claim workflow
- Quotation calculator for solar packages
- Dealer/customer management
- Sales, revenue, warranty, and stock analytics
- Real-time solar business alerts using Socket.IO
- Professional solar yellow, deep navy, and energy green dashboard theme
- Different page content for every sidebar module

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS
- Recharts
- Framer Motion
- Lucide React
- Socket.IO Client

### Backend

- Node.js
- Express
- TypeScript
- Socket.IO
- Demo authentication
- In-memory solar business data

## Demo Login

Admin:

```txt
Email: admin@solarshop.ai
Password: password123
```

Sales Manager:

```txt
Email: sales@solarshop.ai
Password: password123
```

Inventory Manager:

```txt
Email: inventory@solarshop.ai
Password: password123
```

Technician:

```txt
Email: technician@solarshop.ai
Password: password123
```

Dealer Manager:

```txt
Email: dealer@solarshop.ai
Password: password123
```

## Run Locally

```bash
npm install
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

Health check:

```txt
http://localhost:5000/api/health
```

## Pages

- Dashboard
- Products
- Solar Inventory
- Orders
- Dealers
- Installations
- Warranty
- Quotations
- Customers
- Analytics
- Settings

## Future Improvements

- Add MongoDB or PostgreSQL for persistent solar product, dealer, order, and warranty data
- Add secure password hashing and JWT refresh tokens
- Add complete RBAC for Admin, Sales, Inventory, Dealer, Technician, and Support roles
- Add dealer self-service portal
- Add product image uploads and cloud storage support
- Add real payment gateway integration
- Add invoice and PDF quotation generation
- Add solar load calculator based on customer appliance requirements
- Add installation site mapping and technician route planning
- Add warranty serial-number verification
- Add supplier and warehouse transfer workflow
- Add inventory forecasting and low-stock predictions
- Add automated dealer performance scoring
- Add audit logs for every admin action
- Add Swagger API documentation
- Add Docker and production deployment configuration

## Safety Notice

This is a portfolio/demo admin dashboard. It is not a real electrical safety, installation, warranty, or engineering design system. Real solar installation systems require certified electrical design, safety checks, compliance, and professional engineering validation.

## GitHub Description

A professional full-stack solar products e-commerce admin dashboard built with React, TypeScript, Express, Socket.IO, Recharts, and Framer Motion for solar panels, inverters, batteries, dealer orders, installations, warranty tracking, quotations, and renewable-energy business analytics.
