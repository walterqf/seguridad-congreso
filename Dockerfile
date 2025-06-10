# Etapa 1: Construcción de la aplicación
FROM node:18-alpine AS builder

WORKDIR /app

# Copiar archivos del proyecto
COPY . .

# Instalar dependencias y compilar Nuxt
RUN npm install --frozen-lockfile \
    && npm run build \
    && npm prune --production

# Etapa 2: Servidor optimizado para producción
FROM node:18-alpine

WORKDIR /app

# Copiar solo la compilación y las dependencias necesarias
COPY --from=builder /app/.output ./.output
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Configurar variables de entorno
ENV NUXT_HOST=0.0.0.0
ENV NUXT_PORT=3000

# Exponer el puerto en el contenedor
EXPOSE 3000

# Comando de inicio para producción
CMD ["node", ".output/server/index.mjs"]


