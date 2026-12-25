import { useCallback, useEffect, useState } from 'react';
import { LatestReleaseInfo } from '../config/site';
import { fetchLatestRelease } from '../utils/githubRelease';

interface UseLatestReleaseResult {
  release: LatestReleaseInfo | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<LatestReleaseInfo | null>;
}

export function useLatestRelease(): UseLatestReleaseResult {
  const [release, setRelease] = useState<LatestReleaseInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (): Promise<LatestReleaseInfo | null> => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLatestRelease();
      setRelease(data);
      return data;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to load latest release details.';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { release, loading, error, refetch: load };
}
