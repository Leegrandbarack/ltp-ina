import { describe, it, expect, vi, beforeEach } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react';
import { createElement, type ReactNode } from 'react';
import { readContent, useContentWrite, contentKey } from './useContent';

const service = vi.hoisted(() => ({ from: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: service }));

function mockRead(results: unknown[]) {
  const query = { select: vi.fn(), eq: vi.fn(), order: vi.fn(), range: vi.fn() };
  query.select.mockReturnValue(query); query.eq.mockReturnValue(query); query.order.mockReturnValue(query);
  results.forEach(result => query.range.mockResolvedValueOnce(result));
  service.from.mockReturnValue(query);
  return query;
}
beforeEach(() => vi.clearAllMocks());

describe('contenus publics et opérations administratives', () => {
  it.each(['actualites', 'gallery_images'] as const)('ne demande que les publications de %s', async table => {
    const query = mockRead([{ data: [{ id: 'visible', published: true }], error: null }, { data: [], error: null }]);
    const rows = await readContent(table);
    expect(query.eq).toHaveBeenCalledWith('published', true);
    expect(rows).toEqual([{ id: 'visible', published: true }]);
    expect(query.range).toHaveBeenLastCalledWith(1, 100);
  });
  it('ne présente pas une erreur comme une liste vide', async () => {
    mockRead([{ data: null, error: new Error('lecture refusée') }]);
    await expect(readContent('actualites')).rejects.toThrow('lecture refusée');
  });
  it('laisse les brouillons accessibles à l’administration', async () => {
    const query = mockRead([{ data: [{ id: 'draft', published: false }], error: null }, { data: [], error: null }]);
    expect(await readContent('actualites', true)).toHaveLength(1);
    expect(query.eq).not.toHaveBeenCalled();
  });
  it('invalide les listes publiques et administratives après une écriture confirmée', async () => {
    const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
    client.setQueryData(contentKey('actualites'), [{ title: 'ancien' }]);
    client.setQueryData(contentKey('actualites', true), [{ title: 'ancien' }]);
    const wrapper = ({ children }: { children: ReactNode }) => createElement(QueryClientProvider, { client }, children);
    const { result } = renderHook(() => useContentWrite(), { wrapper });
    await act(async () => { await result.current.mutateAsync(async () => ({ data: [{ id: 'a' }], error: null })); });
    expect(client.getQueryState(contentKey('actualites'))?.isInvalidated).toBe(true);
    expect(client.getQueryState(contentKey('actualites', true))?.isInvalidated).toBe(true);
  });
  it('refuse un faux succès lorsque aucune ligne ne change', async () => {
    const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
    const wrapper = ({ children }: { children: ReactNode }) => createElement(QueryClientProvider, { client }, children);
    const { result } = renderHook(() => useContentWrite(), { wrapper });
    await act(async () => { await expect(result.current.mutateAsync(async () => ({ data: [], error: null }))).rejects.toThrow('Enregistrement introuvable'); });
    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
