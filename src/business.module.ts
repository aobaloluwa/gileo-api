import { Module } from '@nestjs/common';
import { BusinessController } from './business.controller';
import { BusinessService } from './business.service';
import { PrismaModule } from './prisma/prisma.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({ imports: [PrismaModule, NotificationsModule], controllers: [BusinessController], providers: [BusinessService] })
export class BusinessModule {}
