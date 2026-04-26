import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FormsController } from './forms/forms.controller';
import { FormsService } from './forms/forms.service';

@Module({
  imports: [],
  controllers: [AppController, FormsController],
  providers: [AppService, FormsService],
})
export class AppModule {}
