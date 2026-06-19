const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Запуск seed...');
  
  // Создание администратора, если его нет
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@inzhenerim.ru';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail }
  });
  
  if (!existingAdmin) {
    // В реальном проекте здесь должен быть хешированный пароль
    // Для демонстрации создаём пользователя
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: adminPassword, // ВАЖНО: в реальном проекте хешируйте пароль!
        role: 'ADMIN',
        emailVerified: true
      }
    });
    console.log('✅ Администратор создан:', adminEmail);
  } else {
    console.log('✅ Администратор уже существует');
  }
  
  console.log('✅ Seed завершён');
}

main()
  .catch(e => {
    console.error('❌ Ошибка seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
