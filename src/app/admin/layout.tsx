import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';

// A autenticação de /admin é feita pelo middleware existente.
// O shell oculta a navegação administrativa na tela pública de login.
export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminShell>{children}</AdminShell>;
}
