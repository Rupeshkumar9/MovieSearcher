"use client";

import axios from "axios";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

export type WatchlistStatus = "plan_to_watch" | "watching" | "completed";

export interface ClientUser {
  id: string;
  name: string;
  email: string;
  favoriteMovieIds: number[];
  watchlistMap: Record<number, WatchlistStatus>;
}

export interface MovieActionPayload {
  tmdbMovieId: number;
  title: string;
  posterPath?: string | null;
  releaseYear?: string | null;
  voteAverage?: number | null;
}

interface LoginPromptState {
  open: boolean;
  message: string;
}

interface UserContextValue {
  user: ClientUser | null;
  isLoading: boolean;
  favoriteIds: Set<number>;
  watchlistMap: Record<number, WatchlistStatus>;
  loginPrompt: LoginPromptState;
  openLoginPrompt: (message: string) => void;
  closeLoginPrompt: () => void;
  hydrateUser: (user: ClientUser | null) => void;
  refreshUser: () => Promise<void>;
  toggleFavorite: (movie: MovieActionPayload) => Promise<boolean>;
  setWatchlistStatus: (
    movie: MovieActionPayload,
    status: WatchlistStatus | null
  ) => Promise<boolean>;
  updateProfileName: (name: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
  logout: () => Promise<void>;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<ClientUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loginPrompt, setLoginPrompt] = useState<LoginPromptState>({
    open: false,
    message: "",
  });

  const hydrateUser = useCallback((nextUser: ClientUser | null) => {
    setUser(nextUser);
    setIsLoading(false);
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await axios.get<{ user: ClientUser | null }>(
        "/api/auth/me"
      );
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    axios
      .get<{ user: ClientUser | null }>("/api/auth/me")
      .then(({ data }) => {
        if (active) {
          setUser(data.user);
        }
      })
      .catch(() => {
        if (active) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const openLoginPrompt = useCallback((message: string) => {
    setLoginPrompt({ open: true, message });
  }, []);

  const closeLoginPrompt = useCallback(() => {
    setLoginPrompt((prev) => ({ ...prev, open: false }));
  }, []);

  const toggleFavorite = useCallback(
    async (movie: MovieActionPayload): Promise<boolean> => {
      if (!user) {
        openLoginPrompt("Please log in to save movies to your Favorites.");
        return false;
      }

      const isCurrentlyFav = user.favoriteMovieIds.includes(movie.tmdbMovieId);
      const nextFavorites = isCurrentlyFav
        ? user.favoriteMovieIds.filter((id) => id !== movie.tmdbMovieId)
        : [...user.favoriteMovieIds, movie.tmdbMovieId];

      setUser((prev) =>
        prev ? { ...prev, favoriteMovieIds: nextFavorites } : prev
      );

      try {
        if (isCurrentlyFav) {
          await axios.delete(`/api/favorites/${movie.tmdbMovieId}`);
        } else {
          await axios.post("/api/favorites", movie);
        }
        router.refresh();
        return true;
      } catch (err) {
        setUser((prev) =>
          prev ? { ...prev, favoriteMovieIds: user.favoriteMovieIds } : prev
        );
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          openLoginPrompt("Please log in to save movies to your Favorites.");
        }
        return false;
      }
    },
    [user, openLoginPrompt, router]
  );

  const setWatchlistStatus = useCallback(
    async (
      movie: MovieActionPayload,
      status: WatchlistStatus | null
    ): Promise<boolean> => {
      if (!user) {
        openLoginPrompt("Please log in to manage your Watchlist.");
        return false;
      }

      const previousMap = { ...user.watchlistMap };
      const nextMap = { ...user.watchlistMap };
      if (status === null) {
        delete nextMap[movie.tmdbMovieId];
      } else {
        nextMap[movie.tmdbMovieId] = status;
      }

      setUser((prev) => (prev ? { ...prev, watchlistMap: nextMap } : prev));

      try {
        if (status === null) {
          await axios.delete(`/api/watchlist/${movie.tmdbMovieId}`);
        } else if (previousMap[movie.tmdbMovieId]) {
          await axios.patch(`/api/watchlist/${movie.tmdbMovieId}`, { status });
        } else {
          await axios.post("/api/watchlist", { ...movie, status });
        }
        router.refresh();
        return true;
      } catch (err) {
        setUser((prev) =>
          prev ? { ...prev, watchlistMap: previousMap } : prev
        );
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          openLoginPrompt("Please log in to manage your Watchlist.");
        }
        return false;
      }
    },
    [user, openLoginPrompt, router]
  );

  const updateProfileName = useCallback(
    async (name: string) => {
      const { data } = await axios.patch<{
        user: { id: string; name: string; email: string };
      }>("/api/auth/profile", { name });
      setUser((prev) => (prev ? { ...prev, name: data.user.name } : prev));
      router.refresh();
    },
    [router]
  );

  const deleteAccount = useCallback(async () => {
    await axios.delete("/api/auth/profile");
    setUser(null);
    router.push("/");
    router.refresh();
  }, [router]);

  const logout = useCallback(async () => {
    await axios.post("/api/auth/logout");
    setUser(null);
    router.refresh();
  }, [router]);

  const favoriteIds = new Set(user?.favoriteMovieIds ?? []);
  const watchlistMap = user?.watchlistMap ?? {};

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        favoriteIds,
        watchlistMap,
        loginPrompt,
        openLoginPrompt,
        closeLoginPrompt,
        hydrateUser,
        refreshUser,
        toggleFavorite,
        setWatchlistStatus,
        updateProfileName,
        deleteAccount,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return ctx;
}
