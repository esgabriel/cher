# Docker Starter Kit: Laravel + React + Nginx

Este repositorio es un **starter-kit / template** para levantar entornos **local, staging y producción** usando Docker, con una arquitectura desacoplada:

* **Laravel** → Backend (APIs, lógica de negocio, procesamiento de datos)
* **React JS** → Frontend (renderizado y consumo de APIs)
* **Nginx** → Servidor web y reverse proxy
* **PostgreSQL + pgAdmin** (local)
* **MySQL + phpMyAdmin** (opcional en local)
* **AWS RDS** (staging y producción)
* **Certbot + SSL** (staging y producción)

El objetivo es que cualquier miembro del equipo pueda:

1. Clonar el repositorio
2. Ejecutar unos cuantos comandos
3. Tener el entorno funcionando sin configuración manual compleja

---

## 1. Arquitectura General

```
┌──────────┐      ┌──────────┐      ┌────────────┐
│  React   │ ---> │  Nginx   │ ---> │  Laravel   │ ---> RDS (stg/prod)
│ Frontend │      │ Reverse  │      │   API      │
└──────────┘      │  Proxy   │      └────────────┘
                   └────┬─────┘
                        │
              ┌─────────┴─────────┐
              │ Local DB (opcional)│
              │ Postgres / MySQL   │
              └───────────────────┘
```

---

## 2. Estructura de Directorios

```
project-root/
│
├── docker/
│   ├── nginx/
│   │   ├── local.conf
│   │   ├── staging.conf
│   │   ├── production.conf
│   │   └── ssl/
│   ├── php/
│   │   └── Dockerfile
│   ├── node/
│   │   └── Dockerfile
│   └── certbot/
│       ├── conf/
│       └── www/
│
├── backend/                # Laravel
│   ├── app/
│   ├── routes/api.php
│   ├── .env.example
│   └── Dockerfile
│
├── frontend/               # React
│   ├── src/
│   ├── .env.example
│   └── Dockerfile
│
├── database/
│   ├── postgres/
│   └── mysql/
│
├── docker-compose.local.yml
├── docker-compose.staging.yml
├── docker-compose.production.yml
│
├── Makefile
├── .env.local
├── .env.staging
├── .env.production
│
└── README.md
```

---

## 3. Entornos

### Local

* Docker + Docker Compose
* Laravel + React
* Nginx
* PostgreSQL + pgAdmin **o** MySQL + phpMyAdmin
* HTTP (sin SSL)

### Staging / Producción

* Docker + Docker Compose
* Laravel + React
* Nginx
* AWS RDS (fuera de Docker)
* SSL con Certbot
* Redirección automática HTTP → HTTPS

---

## 4. Configuración de Dominios y Subdominios

Los dominios **NO están hardcodeados**.

Se configuran manualmente mediante variables de entorno:

### `.env.staging` / `.env.production`

```
APP_DOMAIN=midominio.com
API_SUBDOMAIN=api.midominio.com
FRONT_SUBDOMAIN=www.midominio.com
```

Estos valores son usados por:

* Nginx (`server_name`)
* Certbot
* Variables de entorno de Laravel y React

---

## 5. Comunicación Laravel ↔ React

* Laravel expone APIs REST (`/api/*`)
* React consume APIs usando la variable:

```
REACT_APP_API_URL=https://api.midominio.com
```

* Nginx enruta:

   * `/` → React
   * `/api` → Laravel

---

## 6. SSL con Certbot (Staging / Producción)

* Certificados automáticos con Let's Encrypt
* Renovación automática
* Redirección HTTP → HTTPS

Los archivos SSL viven en:

```
docker/certbot/conf/
```

---

## 7. Makefile (Comandos Rápidos)

Ejemplos de comandos disponibles:

```
make local-up
make local-down
make local-build

make staging-up
make production-up

make artisan
make npm
```

Esto evita que el equipo tenga que memorizar comandos largos de Docker.

---

## 8. Flujo de Trabajo del Equipo

1. Clonar repositorio
2. Copiar variables de entorno

```
cp .env.local.example .env.local
```

3. Levantar entorno local

```
make local-up
```

4. Acceder:

* Frontend: [http://localhost](http://localhost)
* API: [http://localhost/api](http://localhost/api)
* pgAdmin / phpMyAdmin

---

## 9. Despliegue en AWS (Staging / Producción)

1. Crear EC2
2. Instalar Docker y Docker Compose
3. Clonar repositorio
4. Configurar `.env.staging` o `.env.production`
5. Apuntar dominio a la IP
6. Ejecutar:

```
make staging-up
```

Certbot se encarga del SSL automáticamente.

---

## 10. Objetivo del Template

✔ Reutilizable para múltiples proyectos
✔ Escalable
✔ Estándar para el equipo
✔ Fácil despliegue
✔ Compatible con CI/CD

---

## 11. Siguientes Pasos Recomendados

* Integrar GitHub Actions
* Versionar imágenes Docker
* Agregar health checks
* Agregar rollback automático

---

**Este starter-kit está pensado para equipos profesionales y despliegues reales en AWS.**
