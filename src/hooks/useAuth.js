import { jwtDecode } from 'jwt-decode';

const SUPERADMIN_PERMISSIONS = [
  'view_operators', 'create_operators', 'edit_operators', 'delete_operators',
  'view_tasks',     'create_tasks',     'edit_tasks',     'delete_tasks',
  'view_booklets',  'create_booklets',  'edit_booklets',  'delete_booklets',
  'view_reports',   'create_reports',   'edit_reports',   'delete_reports',
  'view_admins',    'create_admins',    'edit_admins',    'delete_admins',
];

export default function useAuth() {
  try {
    const token = localStorage.getItem('token');
    if (!token) return { role: null, permissions: [] };
    const decoded = jwtDecode(token);
    localStorage.setItem('permissions', JSON.stringify(decoded?.permissions) || '');
    const role = decoded.role ?? decoded.Role ?? decoded.userRole ?? null;
    const permissions = decoded.permissions ?? decoded.Permissions ?? [];
    const roleLower = role?.toLowerCase();
    const isSuperAdmin = roleLower === 'superadmin';
    const isAdmin = roleLower === 'admin';
    const adminPermissions = SUPERADMIN_PERMISSIONS.filter(p => !p.includes('admins'));
    return {
      role,
      permissions: isSuperAdmin ? SUPERADMIN_PERMISSIONS : isAdmin ? adminPermissions : permissions,
    };
  } catch {
    return { role: null, permissions: [] };
  }
}

export function hasPermission(permissions, permission) {
  return permissions.includes(permission);
}
