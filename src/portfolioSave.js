async function getResponseError(response) {
  const contentType = response.headers.get("content-type") || "";
  const responseText = await response.text().catch(() => "");
  if (contentType.includes("application/json") && responseText) {
    try {
      const body = JSON.parse(responseText);
      if (typeof body.error === "string" && body.error.trim()) {
        return body.error;
      }
    } catch {
      // Fall through to the status-specific message.
    }
  }
  if (response.status === 413) {
    return "The server rejected this save because it exceeds the 8 MB API limit. Reduce uploaded images or the resume PDF.";
  }
  if (response.status === 401) {
    return "Your Admin session expired. Sign in again and retry.";
  }
  if (response.status === 400) {
    return "The server rejected the portfolio data. Check required portfolio fields and try again.";
  }
  if (response.status === 403) {
    return "The server blocked this save request. Refresh the Admin page and retry.";
  }
  if (response.status === 429) {
    return "The server is receiving too many requests. Wait a moment and retry.";
  }
  if (
    responseText &&
    !/<(?:!doctype|html)\b/i.test(responseText) &&
    responseText.length <= 300
  ) {
    return responseText.trim();
  }
  if (response.status >= 500) {
    return `The server could not save the portfolio (HTTP ${response.status}). Please retry.`;
  }
  return `The portfolio save failed (HTTP ${response.status}). Please retry.`;
}

export function createPortfolioSaver({
  fetchImpl = (...args) => fetch(...args),
  maxBytes,
  onPendingChange = () => {},
  onUnauthorized = () => {},
  onRequestError = () => {},
}) {
  let queue = Promise.resolve();
  let lastSavedBody = null;
  const pendingByBody = new Map();

  const save = (snapshot, { force = false } = {}) => {
    let body;
    try {
      body = JSON.stringify(snapshot);
      if (typeof body !== "string") throw new Error("No JSON body");
    } catch {
      return Promise.resolve({
        ok: false,
        error: "Portfolio data could not be serialized for saving.",
      });
    }

    const bytes = new Blob([body]).size;
    if (bytes > maxBytes) {
      return Promise.resolve({
        ok: false,
        error: `Portfolio JSON is ${(bytes / (1024 * 1024)).toFixed(2)} MB; the safe limit is ${(maxBytes / (1024 * 1024)).toFixed(2)} MB for the existing 8 MB API. Reduce uploaded images or the resume PDF.`,
      });
    }

    const pending = pendingByBody.get(body);
    if (pending) return pending;

    onPendingChange(1);
    const request = queue.catch(() => {}).then(async () => {
      if (!force && lastSavedBody === body) {
        return { ok: true, unchanged: true };
      }

      try {
        const response = await fetchImpl("/api/portfolio", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body,
        });
        if (!response.ok) {
          const error = await getResponseError(response);
          if (response.status === 401) onUnauthorized();
          return { ok: false, error };
        }

        const result = await response.json().catch(() => null);
        if (result?.ok !== true) {
          return {
            ok: false,
            error:
              (typeof result?.error === "string" && result.error) ||
              "The server returned an unexpected response while saving.",
          };
        }
        lastSavedBody = body;
        return { ok: true };
      } catch (error) {
        onRequestError(error);
        return {
          ok: false,
          error: `Could not reach the portfolio API.${error instanceof Error ? ` ${error.message}` : " Check your connection and retry."}`,
        };
      }
    });

    pendingByBody.set(body, request);
    queue = request.then(
      () => undefined,
      () => undefined,
    );
    request.then(
      () => {
        if (pendingByBody.get(body) === request) pendingByBody.delete(body);
        onPendingChange(-1);
      },
      () => {
        if (pendingByBody.get(body) === request) pendingByBody.delete(body);
        onPendingChange(-1);
      },
    );
    return request;
  };

  return {
    save,
    markSaved(snapshot) {
      lastSavedBody = JSON.stringify(snapshot);
    },
    isSaved(snapshot) {
      return JSON.stringify(snapshot) === lastSavedBody;
    },
  };
}
