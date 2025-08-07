import { useState, useEffect } from 'react';
import { ApiCategory, Api } from '@/shared/types';

export function useCategories() {
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        if (!response.ok) throw new Error('Failed to fetch categories');
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error };
}

export function useApis(categoryId: number | null) {
  const [apis, setApis] = useState<Api[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoryId) {
      setApis([]);
      return;
    }

    const fetchApis = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/categories/${categoryId}/apis`);
        if (!response.ok) throw new Error('Failed to fetch APIs');
        const data = await response.json();
        setApis(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchApis();
  }, [categoryId]);

  return { apis, loading, error };
}
