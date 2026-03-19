import { useCallback, useState } from "react";

function useApi(apiFn) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError("");
      try {
        return await apiFn(...args);
      } catch (err) {
        const message = err.response?.data?.message || err.message || "Request failed";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiFn]
  );

  return { execute, loading, error };
}

export default useApi;
