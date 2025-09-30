// Build via Node to bypass shell shim permissions on Vercel
import { build } from 'vite';

try {
  await build();
  console.log('✅ Vite build concluído');
} catch (err) {
  console.error('❌ Erro no Vite build:');
  console.error(err);
  process.exit(1);
}
