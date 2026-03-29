import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";

import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle("itcor.kz swagger")
    .setDescription("REST API swagger description")
    .setVersion("1.0")
    .addTag("itcor")
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("/api/swagger", app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
