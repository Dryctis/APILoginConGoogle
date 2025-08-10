import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Configura el puerto para que lo lea de las variables de entorno, si existe
  const port = process.env.PORT || 3000;

  // 2. Habilita CORS para permitir peticiones desde tu frontend
  app.enableCors({
    // El 'origin' debe coincidir con la URL de tu frontend
    origin: 'http://localhost:5173', 
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos HTTP permitidos
    credentials: true, // Permite el envío de cookies y cabeceras de autorización
  });

  await app.listen(port);
  console.log(`La aplicación NestJS está escuchando en el puerto ${port}`);
}

bootstrap();