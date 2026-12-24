import { useCallback, useEffect, useRef, useState } from "react";

export function usePrevious(value) {
  const previous = useRef();
  useEffect(() => { previous.current = value; }, [value]);
  return previous.current;
}

export function useWindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return width;
}

export function useFetch(url, { skip = false, transform = (value) => value } = {}) {
  const [state, setState] = useState({ data: null, loading: false, error: null });
  const transformRef = useRef(transform);
  useEffect(() => { transformRef.current = transform; }, [transform]);
  const load = useCallback(async (signal) => {
    if (skip || !url) return;
    setState((old) => ({ ...old, loading: true, error: null }));
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json = await response.json();
      setState({ data: transformRef.current(json), loading: false, error: null });
    } catch (error) {
      if (error.name !== "AbortError") setState({ data: null, loading: false, error: error.message });
    }
  }, [url, skip]);
  useEffect(() => {
    if (skip || !url) return;
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load, skip, url]);
  const refetch = useCallback(() => {
    const controller = new AbortController();
    return load(controller.signal);
  }, [load]);
  return { ...state, refetch };
}