import "server-only";
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const TMDB_BASE_URL = process.env.TMDB_BASE_URL?.trim() || "https://api.themoviedb.org/3";

function getTmdbCredentials() {
  const readAccessToken = (
    process.env.TMDB_READ_ACCESS_TOKEN ??
    process.env.access_token ??
    ""
  ).trim();
  const apiKey = (
    process.env.TMDB_API_KEY ??
    process.env.api_key ??
    ""
  ).trim();

  return { readAccessToken, apiKey };
}

export class TmdbApiError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "TmdbApiError";
    this.status = status;
  }
}

interface RetryableConfig extends InternalAxiosRequestConfig {
  __retryCount?: number;
}

export const tmdbClient = axios.create({
  baseURL: TMDB_BASE_URL,
  timeout: 15_000,
  headers: {
    Accept: "application/json",
  },
});

tmdbClient.interceptors.request.use((config) => {
  const { readAccessToken, apiKey } = getTmdbCredentials();

  if (!readAccessToken && !apiKey) {
    throw new TmdbApiError(
      "TMDB credentials are not configured on the server.",
      500
    );
  }

  if (readAccessToken) {
    config.headers.Authorization = `Bearer ${readAccessToken}`;
  } else if (apiKey) {
    config.params = {
      ...(config.params ?? {}),
      api_key: apiKey,
    };
  }

  return config;
});

tmdbClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ status_message?: string }>) => {
    const config = error.config as RetryableConfig | undefined;
    const status = error.response?.status;
    const isTransient =
      !error.response || status === 429 || (status !== undefined && status >= 500);

    if (config && isTransient) {
      config.__retryCount = (config.__retryCount ?? 0) + 1;
      if (config.__retryCount <= 2) {
        const delayMs = config.__retryCount * 350;
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        return tmdbClient.request(config);
      }
    }

    const resolvedStatus = status ?? 502;
    const upstreamMessage = error.response?.data?.status_message;

    if (resolvedStatus === 401) {
      return Promise.reject(
        new TmdbApiError("TMDB authentication failed on server.", 502)
      );
    }
    if (resolvedStatus === 404) {
      return Promise.reject(
        new TmdbApiError(upstreamMessage || "Requested media was not found.", 404)
      );
    }
    if (resolvedStatus === 429) {
      return Promise.reject(
        new TmdbApiError("TMDB rate limit reached. Please try again shortly.", 429)
      );
    }

    return Promise.reject(
      new TmdbApiError(
        upstreamMessage ||
        `Failed to fetch movie data from TMDB (${error.code || "network error"}).`,
        resolvedStatus >= 400 && resolvedStatus < 600 ? resolvedStatus : 502
      )
    );
  }
);
