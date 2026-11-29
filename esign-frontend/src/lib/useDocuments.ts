import { useCallback, useEffect, useState } from "react";
import { getDocuments, type DocumentItem } from "../services/documentService";
import { apiErrorMessage } from "../services/api";

/** Loads the signed-in user's documents */
export const useDocuments = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;

    getDocuments()
      .then((docs) => {
        if (!active) return;
        setDocuments(docs);
        setError("");
      })
      .catch((err) => {
        if (active) setError(apiErrorMessage(err, "Couldn't load your documents"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [version]);

  const reload = useCallback(() => {
    setLoading(true);
    setVersion((v) => v + 1);
  }, []);

  return { documents, loading, error, reload };
};
