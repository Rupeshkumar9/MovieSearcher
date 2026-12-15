"use client";

import { useEffect } from "react";
import { useUser, type ClientUser } from "./UserProvider";

export function SessionSync({ initialUser }: { initialUser: ClientUser | null }) {
  const { hydrateUser } = useUser();

  useEffect(() => {
    hydrateUser(initialUser);
  }, [initialUser, hydrateUser]);

  return null;
}
