import axios from "axios";
import { useEffect, useState } from "react";

type HealthResponse = {
  status: string;
  service: string;
  timestamp: string;
};

const apiBaseUrl = (import.meta.env.VITE_API_URL as string | undefined) ?? "/api";

export default function StatusPanel() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    void axios
      .get<HealthResponse>(`${apiBaseUrl}/health`)
      .then((response) => {
        if (!isMounted) {
          return;
        }

        setHealth(response.data);
        setErrorMessage(null);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setHealth(null);
        setErrorMessage("Backend health endpoint is not reachable yet.");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="status-panel card-surface">
      <div className="status-header">
        <h3>API Status</h3>
        <span className={health ? "status-pill status-ok" : "status-pill status-warn"}>
          {health ? "Connected" : "Waiting"}
        </span>
      </div>

      {health ? (
        <dl className="status-grid">
          <div>
            <dt>Service</dt>
            <dd>{health.service}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{health.status}</dd>
          </div>
          <div>
            <dt>Updated</dt>
            <dd>{new Date(health.timestamp).toLocaleString()}</dd>
          </div>
        </dl>
      ) : (
        <p>{errorMessage ?? "Checking backend status..."}</p>
      )}
    </section>
  );
}