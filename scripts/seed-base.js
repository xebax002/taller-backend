// scripts/seed-base.js
require('dotenv').config();
const {
  sequelize, UserStatus, DocumentType, Role, Permission, Module,
  PqrsType, PqrsStatus, User, UserRole, Profile, RoleModulePermission,
} = require('../src/models');
const { hashPassword } = require('../src/utils/password');

async function run() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a MySQL');

    // 1. UserStatus
    const statuses = [
      { id: 1, name: 'Activo', description: 'Usuario activo' },
      { id: 2, name: 'Inactivo', description: 'Usuario inactivo' },
      { id: 3, name: 'Suspendido', description: 'Usuario suspendido' },
    ];
    for (const s of statuses) {
      await UserStatus.findOrCreate({ where: { id: s.id }, defaults: s });
    }
    console.log('✅ UserStatus listos');

    // 2. DocumentType
    const docTypes = [
      { id: 1, name: 'CC', description: 'Cédula de Ciudadanía' },
      { id: 2, name: 'TI', description: 'Tarjeta de Identidad' },
      { id: 3, name: 'CE', description: 'Cédula de Extranjería' },
      { id: 4, name: 'PAS', description: 'Pasaporte' },
    ];
    for (const d of docTypes) {
      await DocumentType.findOrCreate({ where: { id: d.id }, defaults: d });
    }
    console.log('✅ DocumentType listos');

    // 3. Roles
    const roles = [
      { id: 1, name: 'admin', description: 'Administrador del sistema', is_active: 1 },
      { id: 2, name: 'user', description: 'Ciudadano / Usuario final', is_active: 1 },
    ];
    for (const r of roles) {
      await Role.findOrCreate({ where: { id: r.id }, defaults: r });
    }
    console.log('✅ Roles base listos');

    // 4. Permissions
    const perms = [
      { id: 1, name: 'view', description: 'Ver / Consultar' },
      { id: 2, name: 'create', description: 'Crear' },
      { id: 3, name: 'edit', description: 'Modificar / Editar' },
      { id: 4, name: 'delete', description: 'Eliminar' },
      { id: 5, name: 'print', description: 'Imprimir' },
      { id: 6, name: 'download', description: 'Descargar' },
    ];
    for (const p of perms) {
      await Permission.findOrCreate({ where: { id: p.id }, defaults: p });
    }
    console.log('✅ Permissions listos');

    // 5. Modules
    const mods = [
      { id: 1, name: 'Dashboard', route: '#/dashboard', icon: 'bi-speedometer2', is_active: 1 },
      { id: 2, name: 'Usuarios', route: '#/users', icon: 'bi-people', is_active: 1 },
      { id: 3, name: 'Roles', route: '#/roles', icon: 'bi-shield-check', is_active: 1 },
      { id: 4, name: 'Perfiles', route: '#/profiles', icon: 'bi-person-badge', is_active: 1 },
      { id: 5, name: 'PQRS', route: '#/pqrs', icon: 'bi-envelope-paper', is_active: 1 },
    ];
    for (const m of mods) {
      await Module.findOrCreate({ where: { id: m.id }, defaults: m });
    }
    console.log('✅ Modules listos');

    // 6. PqrsType
    const pTypes = [
      { id: 1, name: 'Petición', description: 'Solicitud de información' },
      { id: 2, name: 'Queja', description: 'Manifestación de protesta o disgusto' },
      { id: 3, name: 'Reclamo', description: 'Exigencia por inconformidad con servicio' },
      { id: 4, name: 'Sugerencia', description: 'Propuesta de mejora' },
    ];
    for (const pt of pTypes) {
      await PqrsType.findOrCreate({ where: { id: pt.id }, defaults: pt });
    }
    console.log('✅ PqrsType listos');

    // 7. PqrsStatus
    const pStatuses = [
      { id: 1, name: 'Radicada', color: '#3498db' },
      { id: 2, name: 'En Proceso', color: '#f39c12' },
      { id: 3, name: 'Resuelta', color: '#2ecc71' },
      { id: 4, name: 'Cerrada', color: '#95a5a6' },
    ];
    for (const ps of pStatuses) {
      await PqrsStatus.findOrCreate({ where: { id: ps.id }, defaults: ps });
    }
    console.log('✅ PqrsStatus listos');

    // 8. Users
    const pwdHash = await hashPassword('admin123');
    const [adminUser] = await User.findOrCreate({
      where: { id: 1 },
      defaults: { id: 1, username: 'admin', email: 'admin@pqrs.local', password_hash: pwdHash, status_id: 1 },
    });
    const [juanUser] = await User.findOrCreate({
      where: { id: 2 },
      defaults: { id: 2, username: 'juan', email: 'juan@pqrs.local', password_hash: pwdHash, status_id: 1 },
    });
    console.log('✅ Users listos (admin, juan)');

    // 9. User Roles
    await UserRole.findOrCreate({
      where: { user_id: adminUser.id, role_id: 1 },
      defaults: { status_id: 1 },
    });
    await UserRole.findOrCreate({
      where: { user_id: juanUser.id, role_id: 2 },
      defaults: { status_id: 1 },
    });
    console.log('✅ UserRoles listos');

    // 10. Juan's profile
    await Profile.findOrCreate({
      where: { user_id: juanUser.id },
      defaults: {
        first_name: 'Juan Andres',
        last_name: 'Pérez',
        document_type_id: 1,
        document_number: '12345678',
        phone: '3001234567',
        address: 'Calle 10 # 20-30',
      },
    });
    console.log('✅ Profile de juan listo');

    // 11. RoleModulePermission
    // Admin: todo
    const allModules = await Module.findAll();
    const allPerms = await Permission.findAll();
    for (const mod of allModules) {
      for (const perm of allPerms) {
        await RoleModulePermission.findOrCreate({
          where: { role_id: 1, module_id: mod.id, permission_id: perm.id },
          defaults: {},
        });
      }
    }

    // User (rol 2): Dashboard/view, PQRS/view, PQRS/create
    const userGrants = [
      ['Dashboard', 'view'],
      ['PQRS', 'view'],
      ['PQRS', 'create'],
    ];
    for (const [mName, pName] of userGrants) {
      const m = await Module.findOne({ where: { name: mName } });
      const p = await Permission.findOne({ where: { name: pName } });
      if (m && p) {
        await RoleModulePermission.findOrCreate({
          where: { role_id: 2, module_id: m.id, permission_id: p.id },
          defaults: {},
        });
      }
    }
    console.log('✅ Permisos de roles configurados');
    console.log('\n🎉 Base seed finalizado con éxito.');
  } catch (e) {
    console.error('❌ Error en seed:', e);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

run();
