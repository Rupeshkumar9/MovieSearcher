"use client";

import axios from "axios";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Bookmark,
  Calendar,
  Check,
  Heart,
  Loader2,
  MessageSquare,
  Save,
  Trash2,
  User,
} from "lucide-react";
import { useUser } from "@/components/providers/UserProvider";
import { formatDisplayDate } from "@/lib/tmdb-image";

interface ProfileClientProps {
  initialName: string;
  email: string;
  createdAt: string;
  favoritesCount: number;
  watchlistCount: number;
  reviewsCount: number;
}

export function ProfileClient({
  initialName,
  email,
  createdAt,
  favoritesCount,
  watchlistCount,
  reviewsCount,
}: ProfileClientProps) {
  const { updateProfileName, deleteAccount } = useUser();

  const [displayName, setDisplayName] = useState(initialName);
  const [nameInput, setNameInput] = useState(initialName);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleUpdateName = async (e: FormEvent) => {
    e.preventDefault();
    setSaveMessage(null);
    setSaveError(null);
    setSaving(true);

    try {
      await updateProfileName(nameInput.trim());
      setDisplayName(nameInput.trim());
      setSaveMessage("Profile name updated successfully.");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setSaveError(
          (err.response?.data as { error?: string } | undefined)?.error ??
            "Could not update profile."
        );
      } else {
        setSaveError("Could not update profile.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteError(null);
    setDeleting(true);
    try {
      await deleteAccount();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setDeleteError(
          (err.response?.data as { error?: string } | undefined)?.error ??
            "Failed to delete account."
        );
      } else {
        setDeleteError("Failed to delete account.");
      }
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* User Header Card with Generic Avatar */}
      <section className="flex flex-col items-center gap-6 rounded-2xl border border-border-subtle bg-surface p-6 shadow-md sm:flex-row sm:p-8">
        <div
          aria-hidden="true"
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-2 border-accent/40 bg-accent/15 text-accent shadow-inner"
        >
          <User className="h-11 w-11" />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {displayName}
          </h1>
          <p className="mt-1 text-sm text-muted">{email}</p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted">
            <Calendar className="h-3.5 w-3.5 text-accent" />
            Member since {formatDisplayDate(createdAt)}
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
            <Link
              href="/favorites"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/60"
            >
              <Heart className="h-3.5 w-3.5 text-accent" />
              {favoritesCount} Favorites
            </Link>
            <Link
              href="/watchlist"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-amber-400/60"
            >
              <Bookmark className="h-3.5 w-3.5 text-amber-400" />
              {watchlistCount} Watchlist
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground">
              <MessageSquare className="h-3.5 w-3.5 text-sky-400" />
              {reviewsCount} Reviews
            </span>
          </div>
        </div>
      </section>

      {/* Edit Profile Section */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
        <h2 className="text-lg font-bold text-foreground">Edit Profile</h2>
        <p className="mt-1 text-xs text-muted">
          Update your display name shown across your account and reviews.
        </p>

        {saveMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-400">
            <Check className="h-4 w-4 shrink-0" />
            {saveMessage}
          </div>
        )}

        {saveError && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-400"
          >
            {saveError}
          </div>
        )}

        <form onSubmit={handleUpdateName} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="profile-name"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Display Name
            </label>
            <input
              id="profile-name"
              type="text"
              required
              minLength={2}
              maxLength={60}
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                setSaveMessage(null);
              }}
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving || nameInput.trim() === displayName}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Changes
          </button>
        </form>
      </section>

      {/* Delete Account Section */}
      <section className="rounded-2xl border border-red-500/30 bg-surface p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-foreground">Delete Account</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Permanently delete your account along with all saved favorites,
              watchlist items, and reviews. This action cannot be undone.
            </p>
          </div>
        </div>

        {deleteError && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-400"
          >
            {deleteError}
          </div>
        )}

        {!confirmDeleteOpen ? (
          <button
            type="button"
            onClick={() => setConfirmDeleteOpen(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/20"
          >
            <Trash2 className="h-4 w-4" />
            Delete Account
          </button>
        ) : (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/5 p-4">
            <p className="w-full text-xs font-medium text-foreground">
              Are you sure you want to permanently delete your account?
            </p>
            <button
              type="button"
              disabled={deleting}
              onClick={handleDeleteAccount}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              {deleting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Trash2 className="h-3.5 w-3.5" />
              )}
              Yes, Delete My Account
            </button>
            <button
              type="button"
              disabled={deleting}
              onClick={() => setConfirmDeleteOpen(false)}
              className="rounded-xl border border-border-subtle bg-surface-elevated px-4 py-2 text-xs font-semibold text-foreground hover:border-accent/50"
            >
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
