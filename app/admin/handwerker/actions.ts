'use server';

import { revalidatePath } from 'next/cache';
import { decideBetrieb } from '../../../lib/handwerker';

// Die Berechtigung prüft decideBetrieb.
export async function decide(userId: string, status: 'approved' | 'rejected') {
  if (typeof userId !== 'string' || (status !== 'approved' && status !== 'rejected')) throw new Error('Invalid input');
  await decideBetrieb(userId, status);
  revalidatePath('/admin/handwerker');
}
