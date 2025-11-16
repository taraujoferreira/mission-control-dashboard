// src/hooks/useFavorites.test.ts
import { renderHook, act } from '@testing-library/react';
import { useFavorites } from './useFavorites';
import type { Launch } from '../types/launch';

const mockLaunch: Launch = {
  id: 'launch_1',
  name: 'Test Launch',
  date_utc: '2024-01-01T00:00:00.000Z',
  success: true,
  upcoming: false,
  rocket: { name: 'Falcon 9', flickr_images: [] },
  launchpad: { region: 'Florida' },
  links: {},
  flight_number: 1,
  details: 'Test launch details',
};

describe('useFavorites', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('inicia vazio quando não há nada no localStorage', () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([]);
  });

  test('adiciona e remove favoritos com toggleFavorite', () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockLaunch);
    });

    expect(result.current.favorites).toHaveLength(1);
    expect(result.current.isFavorite('launch_1')).toBe(true);

    act(() => {
      result.current.toggleFavorite(mockLaunch);
    });

    expect(result.current.favorites).toHaveLength(0);
    expect(result.current.isFavorite('launch_1')).toBe(false);
  });

  test('persiste no localStorage', () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockLaunch);
    });

    const saved = localStorage.getItem('mission-control-favorites');
    expect(saved).not.toBeNull();

    const arr = JSON.parse(saved as string) as Launch[];
    expect(arr[0].id).toBe('launch_1');
  });
});
