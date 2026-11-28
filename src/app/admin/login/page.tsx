'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LogIn, ShieldCheck, Sparkles } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erroLogo, setErroLogo] = useState(false);
  const modoDemo = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  async function entrar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro(null);
    if (modoDemo) { router.push('/admin'); return; }
    setCarregando(true);
    try {
      const supabase = createClient();
      if (!supabase) throw new Error('Configuração do Supabase não encontrada.');
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha });
      if (error) throw error;
      router.replace('/admin');
      router.refresh();
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível entrar. Confira seu e-mail e senha.');
    } finally { setCarregando(false); }
  }

  return (
    <main className="relative">
      <section className="overflow-hidden rounded-[2rem] border border-areia/15 bg-terra shadow-2xl shadow-black/40">
        <div className="padrao-losangos relative bg-bordo px-6 py-8 text-center sm:px-9 sm:py-10">
          <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-fogo/70 bg-bordo shadow-xl">
            {!erroLogo ? (
              <img
                src="/logo/logo.png"
                alt="Logo Karleane Bezerra Braids Afro"
                onError={() => setErroLogo(true)}
                className="h-full w-full scale-110 object-cover"
              />
            ) : (
              <Sparkles className="h-9 w-9 text-fogo" aria-hidden="true" />
            )}
          </div>
          <p className="relative z-10 mt-4 text-[9px] font-bold uppercase tracking-[0.26em] text-fogo">Área restrita</p>
          <h1 className="relative z-10 mt-1 font-display text-3xl font-bold text-areia-claro sm:text-4xl">Painel Karleane</h1>
          <p className="relative z-10 mt-1 text-xs text-areia/70">Braids Afro · Gestão do estúdio</p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-areia/50"><ShieldCheck className="h-4 w-4 text-liberdade" aria-hidden="true" /> Acesso administrativo seguro</div>
          {modoDemo && <p className="mb-5 rounded-2xl border border-fogo/25 bg-fogo/10 p-3 text-xs leading-relaxed text-areia/80">Modo demonstração: as variáveis do Supabase não estão configuradas. O painel local está liberado e os dados ficam neste navegador.</p>}
          {erro && <p role="alert" className="mb-4 rounded-2xl border border-bordo/60 bg-bordo/35 p-3 text-sm text-areia">{erro}</p>}

          <form onSubmit={entrar} className="space-y-4">
            {!modoDemo && (
              <>
                <div><label htmlFor="admin-email" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/65">E-mail</label><input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" placeholder="admin@seudominio.com" /></div>
                <div><label htmlFor="admin-senha" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-areia/65">Senha</label><input id="admin-senha" type="password" autoComplete="current-password" required value={senha} onChange={(event) => setSenha(event.target.value)} className="min-h-12 w-full rounded-2xl border border-areia/35 bg-terra-fundo px-4 py-3 text-sm text-areia outline-none focus:border-fogo focus:ring-2 focus:ring-fogo/20" placeholder="Sua senha" /></div>
              </>
            )}
            <Button type="submit" fullWidth size="lg" loading={carregando} leftIcon={<LogIn className="h-4 w-4" aria-hidden="true" />}>{modoDemo ? 'Entrar no painel de demonstração' : 'Entrar no painel'}</Button>
          </form>

          <a href="/" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-areia/15 text-xs font-semibold text-areia/60 transition hover:border-fogo hover:text-areia"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar para a vitrine</a>
        </div>
      </section>
      <p className="mt-5 text-center text-[10px] tracking-wide text-areia/35">Karleane Bezerra Braids Afro · Miracema do Tocantins/TO</p>
    </main>
  );
}
