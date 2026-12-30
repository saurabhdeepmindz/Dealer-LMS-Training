/**
 * @file    use-vehicle-models.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-06
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the vehicle model read (API-PRG-05, through VehicleModelClient) has a loading, a success and an error state, sends a lost session to the session-expired handler, can be read again and keeps nothing after the screen is left; its key is written once in programmeKeys.
 */
import { renderToStaticMarkup, vehicleModelsLoader } from '../support/query';
import { ApiError } from '@/lib/api-client';
import type { VehicleModelPage } from '@/features/programme/services/vehicle-model.service';
import { useVehicleModels } from '@/features/programme/hooks/useVehicleModels';
import { keyText, programmeKeys } from '@/features/programme/hooks/programme.keys';

const PAGE: VehicleModelPage = { models: [{ modelId: 'm1', name: 'City 100', covered: true }, { modelId: 'm2', name: 'Trail 200', covered: false }], nextCursor: null };

describe('programmeKeys.vehicleModels', () => {
  it('starts with the root of the feature and tells one search from another', () => {
    expect(programmeKeys.vehicleModels()).toEqual(['programme', 'vehicle-models', '']);
    expect(programmeKeys.vehicleModels('city')).toEqual(['programme', 'vehicle-models', 'city']);
    expect(programmeKeys.vehicleModels()[0]).toBe(programmeKeys.all()[0]);
  });
});

describe('vehicleModelsLoader', () => {
  it('reads the models through VehicleModelClient and gives loading then ready', async () => {
    const listModels = vi.fn(async () => PAGE);
    const l = vehicleModelsLoader({ listModels }, undefined, () => undefined);
    expect(l.snapshot()).toEqual({ status: 'loading' });
    await l.load();
    expect(listModels).toHaveBeenCalledWith({});
    expect(l.snapshot()).toEqual({ status: 'ready', data: PAGE });
  });
  it('passes the search to the client and has the key of the read', async () => {
    const listModels = vi.fn(async () => PAGE);
    const l = vehicleModelsLoader({ listModels }, { search: 'city' }, () => undefined);
    await l.load();
    expect(listModels).toHaveBeenCalledWith({ search: 'city' });
    expect(l.key).toBe(keyText(programmeKeys.vehicleModels('city')));
  });
  it('gives the error state for a failed read and sends a 401 to the session-expired handler', async () => {
    const onLost = vi.fn();
    const l = vehicleModelsLoader({ listModels: async () => { throw new ApiError(401, 'SESSION_EXPIRED', 'x'); } }, undefined, onLost);
    await l.load();
    expect(l.snapshot().status).toBe('error');
    expect(onLost).toHaveBeenCalledTimes(1);
    const other = vehicleModelsLoader({ listModels: async () => { throw new ApiError(500, 'INTERNAL', 'x'); } }, undefined, onLost);
    await other.load();
    expect(other.snapshot().status).toBe('error');
    expect(onLost).toHaveBeenCalledTimes(1);
  });
  it('reads again on reload and keeps nothing after clear', async () => {
    const listModels = vi.fn(async () => PAGE);
    const l = vehicleModelsLoader({ listModels }, undefined, () => undefined);
    await l.load(); await l.reload();
    expect(listModels).toHaveBeenCalledTimes(2);
    l.clear();
    expect(l.snapshot()).toEqual({ status: 'loading' });
  });
});

describe('useVehicleModels', () => {
  it('draws loading first, then the models once the loader has read', async () => {
    const l = vehicleModelsLoader({ listModels: async () => PAGE }, undefined, () => undefined);
    function Probe() { const r = useVehicleModels(undefined, l); return <p data-s={r.status}>{r.models?.map((m) => m.name).join(',')}</p>; }
    expect(renderToStaticMarkup(<Probe />)).toContain('data-s="loading"');
    await l.load();
    const html = renderToStaticMarkup(<Probe />);
    expect(html).toContain('data-s="ready"');
    expect(html).toContain('City 100,Trail 200');
  });
});
