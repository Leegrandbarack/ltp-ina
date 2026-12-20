import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

export type ContentTable = 'actualites' | 'gallery_images' | 'documents';
export const contentKey = (table: ContentTable, admin = false) => ['content', table, admin ? 'admin' : 'public'] as const;

// Read every page, including when the service returns fewer rows than requested.
export async function readContent<T extends ContentTable>(table: T, admin = false): Promise<Tables<T>[]> {
  const rows: Tables<T>[] = [];
  for (;;) {
    let query = supabase.from(table as ContentTable).select('*');
    if (!admin) query = query.eq('published', true);
    if (table === 'gallery_images') query = query.order('sort_order', { ascending: true });
    const { data, error } = await query.order('created_at', { ascending: false }).order('id', { ascending: true }).range(rows.length, rows.length + 99);
    if (error) throw error;
    if (!data?.length) break;
    rows.push(...data as Tables<T>[]);
  }
  return rows;
}

export function useContent<T extends ContentTable>(table: T, admin = false, enabled = true) {
  return useQuery({
    queryKey: contentKey(table, admin),
    queryFn: () => readContent(table, admin),
    enabled,
    staleTime: 0,
    refetchInterval: 5000,
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: true,
  });
}

export function useContentWrite() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (operation: () => PromiseLike<{ error: unknown; data: unknown }>) => {
      const result = await operation();
      if (result.error) throw result.error;
      if (!Array.isArray(result.data) || result.data.length !== 1) throw new Error('Enregistrement introuvable ou accès refusé.');
      return result;
    },
    onSuccess: async () => { await client.invalidateQueries({ queryKey: ['content'] }); },
  });
}
