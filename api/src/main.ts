import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { env } from './shared/config/env';
import { PrismaService } from './shared/database/prisma.service';

// Origens liberadas no CORS: as duas URLs configuradas por variável de
// ambiente (dev e produção) e os domínios do front-end no Vercel — o de
// produção (fincheck.vercel.app) e os previews de cada branch
// (fincheck-git-<branch>-mateus-jesus-de-souzas-projects.vercel.app).
// O preflight (OPTIONS) de uma origem fora dessa lista volta 204 sem o
// cabeçalho Access-Control-Allow-Origin, e o navegador bloqueia a
// requisição — foi o que aconteceu com /auth/signin e /auth/signup.
const vercelOrigin =
  /^https:\/\/fincheck(-git-[a-z0-9-]+-mateus-jesus-de-souzas-projects)?\.vercel\.app$/;

function isAllowedOrigin(origin: string | undefined): boolean {
  if (!origin) {
    // Requisições sem Origin (curl, Insomnia, chamadas servidor-servidor).
    return true;
  }

  return (
    origin === env.feDevURL ||
    origin === env.feProdURL ||
    vercelOrigin.test(origin)
  );
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const prismaService = app.get(PrismaService);
  await prismaService.enableShutdownHooks(app);

  app.enableCors({
    origin: (origin, callback) => {
      callback(null, isAllowedOrigin(origin));
    },
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = process.env.PORT ? Number(process.env.PORT) : 3333;

  await app.listen(port, '0.0.0.0').then(() => {
    console.log(`🚀 HTTP Server running at -> ${port}`);
  });
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
