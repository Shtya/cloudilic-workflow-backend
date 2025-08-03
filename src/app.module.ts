import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggingValidationPipe } from 'common/translationPipe';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApiController } from './app.controller';
import { WorkflowModule } from './workflows/workflows.module';
 @Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST,
      port: parseInt(process.env.DATABASE_PORT, 10),
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      entities: [__dirname + '/../**/*.entity{.ts,.js}'], // Adjusted path
      synchronize: true,
    }),
    WorkflowModule,

  ],
  controllers: [ApiController],
  providers: [LoggingValidationPipe],
  exports: [LoggingValidationPipe],
})
export class AppModule {}


