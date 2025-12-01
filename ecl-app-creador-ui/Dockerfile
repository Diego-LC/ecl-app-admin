# Etapa de compilación
FROM node:18-alpine as build-stage

# Definir variables de entorno para la compilación
ARG VITE_API_BASE_URL=http://api:3000
ARG VITE_BASE_PATH=/creador/
ARG VITE_LOG_LEVEL=warn
ARG VITE_LOG_REDACT_SENSITIVE=true
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
ENV VITE_BASE_PATH=${VITE_BASE_PATH}
ENV VITE_LOG_LEVEL=${VITE_LOG_LEVEL}
ENV VITE_LOG_REDACT_SENSITIVE=${VITE_LOG_REDACT_SENSITIVE}

# Establece el directorio de trabajo en /app
WORKDIR /app

# Copia los archivos package.json y package-lock.json
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia todos los archivos de la aplicación al contenedor
COPY . .

# Compila la aplicación para producción (ajustando base para subruta)
RUN npm run build -- --base=$VITE_BASE_PATH

# Etapa de producción
FROM nginx:stable-alpine as production-stage

# Definir variables de entorno para la producción
ARG VITE_API_BASE_URL=http://api:3000
ARG VITE_BASE_PATH=/creador/
ARG VITE_LOG_LEVEL=warn
ARG VITE_LOG_REDACT_SENSITIVE=true
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
ENV VITE_BASE_PATH=${VITE_BASE_PATH}
ENV VITE_LOG_LEVEL=${VITE_LOG_LEVEL}
ENV VITE_LOG_REDACT_SENSITIVE=${VITE_LOG_REDACT_SENSITIVE}

# Reemplaza el archivo default.conf por tu configuración personalizada
RUN rm /etc/nginx/conf.d/default.conf    
COPY default.conf /etc/nginx/conf.d/default.conf   

# Copia los archivos generados en la etapa de compilación al servidor de nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Exponer el puerto 4202
EXPOSE 4202

# Comando para ejecutar nginx
CMD ["nginx", "-g", "daemon off;"]
