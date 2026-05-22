# NexusERP

NexusERP es una aplicación tipo ERP que estoy desarrollando para gestionar un negocio de forma centralizada.

La idea es tener en una sola plataforma todo lo necesario para llevar la parte comercial y de gestión de una empresa sin depender de herramientas externas.

---

## 🚀 Qué hace la aplicación

- Gestión de usuarios con roles (ADMIN y WORKER)
- Login con autenticación mediante token
- Creación y gestión de leads
- Creación de presupuestos a partir de leads
- Generación de facturas a partir de presupuestos
- Control de productos y stock
- Sistema de métricas básico del negocio

---

## 👤 Roles

- **ADMIN**: gestiona usuarios y tiene acceso a la configuración general del sistema
- **WORKER**: gestiona leads, presupuestos y todo el flujo comercial

---

## 🧱 Arquitectura

El proyecto está dividido en dos partes:

- **Backend**: Node.js + TypeScript con arquitectura basada en dominios (DDD)
- **Frontend**: Next.js + React con Material UI

---

## 🔐 Seguridad

El acceso a las rutas está protegido mediante middleware de autenticación y control de roles.

---

## 📌 Estado del proyecto

Está en desarrollo. Las funcionalidades principales ya están implementadas y ahora estoy mejorando detalles de UX y flujo general.

---

## 🧠 Nota personal

Es un proyecto para aprender y practicar arquitectura backend, autenticación, roles y flujos reales de negocio.