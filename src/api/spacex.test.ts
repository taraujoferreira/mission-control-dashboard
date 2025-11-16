// src/api/spacex.test.ts
import { fetchLaunches, fetchRockets, StatusFilter } from './spacex';
import type { Launch } from '../types/launch';
import type { Rocket } from '../types/rocket';

const globalAny: any = global;

describe('SpaceX API helpers', () => {
  beforeEach(() => {
    globalAny.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('fetchLaunches envia body correto com search e status "success"', async () => {
    const mockResponse: any = {
      docs: [],
      totalDocs: 0,
      totalPages: 0,
      page: 1,
      hasNextPage: false,
    };

    globalAny.fetch.mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    await fetchLaunches(1, 'Starlink', 'success');

    expect(globalAny.fetch).toHaveBeenCalledWith(
      'https://api.spacexdata.com/v5/launches/query',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: expect.any(String),
      })
    );

    const body = JSON.parse(
      (globalAny.fetch.mock.calls[0][1] as RequestInit).body as string
    );

    expect(body.query.name).toEqual({
      $regex: 'Starlink',
      $options: 'i',
    });
    expect(body.query.success).toBe(true);
    expect(body.options.page).toBe(1);
    expect(body.options.limit).toBe(30);
  });

  test('fetchLaunches lança erro quando response não é ok', async () => {
    globalAny.fetch.mockResolvedValue({
      ok: false,
    });

    await expect(fetchLaunches(1, '', 'all')).rejects.toThrow(
      'Failed to fetch launches'
    );
  });

  test('fetchRockets devolve todos quando search vazio', async () => {
    const rockets: Rocket[] = [
      { id: '1', name: 'Falcon 9', description: '', active: true, country: 'USA', first_flight: '2010-06-04', flickr_images: [] },
      { id: '2', name: 'Starship', description: '', active: false, country: 'USA', first_flight: '2023-04-20', flickr_images: [] },
    ];

    globalAny.fetch.mockResolvedValue({
      ok: true,
      json: async () => rockets,
    });

    const result = await fetchRockets('');

    expect(result).toHaveLength(2);
  });

  test('fetchRockets filtra por nome (case-insensitive)', async () => {
    const rockets: Rocket[] = [
      { id: '1', name: 'Falcon 9', description: '', active: true, country: 'USA', first_flight: '2010-06-04', flickr_images: [] },
      { id: '2', name: 'Starship', description: '', active: false, country: 'USA', first_flight: '2023-04-20', flickr_images: [] },
    ];

    globalAny.fetch.mockResolvedValue({
      ok: true,
      json: async () => rockets,
    });

    const result = await fetchRockets('falcon');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Falcon 9');
  });
});
