import { useEffect, useState } from "react";

export default function useFetch(apiFunction) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await apiFunction();
      setData(res);
      setError("");
    } catch (err) {
      console.error(err);
      setError("❌ Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, refetch: fetchData };
}