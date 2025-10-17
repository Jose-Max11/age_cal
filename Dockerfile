# Stage 1: build the React app
FROM node:18 AS build

WORKDIR /app

# copy package files first (cache npm install)
COPY package.json package-lock.json* ./
RUN npm install

# copy rest and build
COPY . .
RUN npm run build

# Stage 2: serve with nginx
FROM nginx:stable-alpine

# Remove default nginx index if present (optional)
RUN rm -rf /usr/share/nginx/html/*

# Copy build from previous stage
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
