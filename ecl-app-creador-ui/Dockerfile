# Etapa de compilación
FROM node:18-alpine as build-stage

# Establece el directorio de trabajo en /app
WORKDIR /app

# Copia los archivos package.json y package-lock.json
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia todos los archivos de la aplicación al contenedor
COPY . .

# Compila la aplicación para producción
RUN npm run build

# Etapa de producción
FROM nginx:stable-alpine as production-stage

# Reemplaza el archivo default.conf por tu configuración personalizada
RUN rm /etc/nginx/conf.d/default.conf    
COPY default.conf /etc/nginx/conf.d/default.conf   

# Copia los archivos generados en la etapa de compilación al servidor de nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Exponer el puerto 4200
EXPOSE 4201

# Comando para ejecutar nginx
CMD ["nginx", "-g", "daemon off;"]
