import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: { title: string; body: string; icon?: string; iconBg?: string; iconColor?: string }) {
    return this.prisma.notification.create({
      data: {
        userId,
        title: data.title,
        body: data.body,
        icon: data.icon || 'notifications',
        iconBg: data.iconBg || '#FFF0F0',
        iconColor: data.iconColor || '#f90202',
      },
    });
  }

  async listMine(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async markAsRead(userId: string, id: string) {
    const notif = await this.prisma.notification.findFirst({
      where: { id, userId },
    });
    if (!notif) throw new NotFoundException('Notification not found.');

    return this.prisma.notification.update({
      where: { id },
      data: { read: true },
    });
  }
}
