import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);   // буде масив або об'єкт з API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => !ignore && setData(json))
      .catch((e) => !ignore && setError(e))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true; // захист від setState після unmount
    };
  }, [url]);

  return { data, loading, error };
}
