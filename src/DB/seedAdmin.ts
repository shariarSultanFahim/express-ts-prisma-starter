import bcrypt from 'bcrypt';
import config from '../config';
import { USER_ROLES } from '../enums/user';
import { logger } from '../shared/logger';
import prisma from '../shared/prisma';

export const seedSuperAdmin = async () => {
  const isExistSuperAdmin = await prisma.user.findFirst({
    where: {
      email: config.super_admin.email as string,
      role: USER_ROLES.SUPER_ADMIN,
    }
  });

  if (!isExistSuperAdmin) {
    const hashedPassword = await bcrypt.hash(
      config.super_admin.password as string,
      Number(config.bcrypt_salt_rounds)
    );
    
    await prisma.user.create({
      data: {
        name: 'Administrator',
        email: config.super_admin.email as string,
        role: USER_ROLES.SUPER_ADMIN,
        password: hashedPassword,
        verified: true,
      }
    });
    logger.info('✨ Super Admin account has been successfully created!');
  }
};
