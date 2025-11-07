import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...')

  // Hashear contraseñas
  const hashedSuperAdminPassword = await bcrypt.hash('SuperAdmin123', 10)
  const hashedAdminPassword = await bcrypt.hash('Admin123', 10)
  const hashedUserPassword = await bcrypt.hash('User123', 10)

  // Crear SuperAdmin
  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@system.com' },
    update: {},
    create: {
      email: 'superadmin@system.com',
      name: 'Super Administrador',
      password: hashedSuperAdminPassword,
      role: 'superadmin',
    },
  })

  console.log('✅ SuperAdmin creado:', superAdmin.email)

  // Crear Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@system.com' },
    update: {},
    create: {
      email: 'admin@system.com',
      name: 'Administrador',
      password: hashedAdminPassword,
      role: 'admin',
    },
  })

  console.log('✅ Admin creado:', admin.email)

  // Crear User
  const user = await prisma.user.upsert({
    where: { email: 'user@system.com' },
    update: {},
    create: {
      email: 'user@system.com',
      name: 'Usuario Regular',
      password: hashedUserPassword,
      role: 'user',
    },
  })

  console.log('✅ User creado:', user.email)

  console.log('\n📋 Credenciales de acceso:')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('🔴 SuperAdmin:')
  console.log('   Email: superadmin@system.com')
  console.log('   Password: SuperAdmin123')
  console.log('   Role: superadmin')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('🟡 Admin:')
  console.log('   Email: admin@system.com')
  console.log('   Password: Admin123')
  console.log('   Role: admin')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('🟢 User:')
  console.log('   Email: user@system.com')
  console.log('   Password: User123')
  console.log('   Role: user')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('\n✨ Seed completado exitosamente!')
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
