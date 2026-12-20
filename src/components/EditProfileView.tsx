import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, ButtonLink, Field, Page, PageHeader, Section, inputClass } from './ui';
import { TAB_PAGES, navigateToTab } from '../utils/routes';

const AVATAR_COLORS = [
  'bg-emerald-600',
  'bg-blue-600',
  'bg-violet-600',
  'bg-amber-600',
  'bg-rose-600',
  'bg-cyan-600',
];

/** Previously a modal over the profile. */
export const EditProfileView: React.FC = () => {
  const { user, profileReady, updateUserProfile, triggerConfetti } = useApp();
  const [displayName, setDisplayName] = useState(user.displayName);
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState(user.bio);
  const [avatarBg, setAvatarBg] = useState(user.avatarBg);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(user.displayName);
    setUsername(user.username);
    setBio(user.bio);
    setAvatarBg(user.avatarBg);
    setAvatarUrl(user.avatarUrl || '');
  }, [user.displayName, user.username, user.bio, user.avatarBg, user.avatarUrl]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 150;
        const MAX_HEIGHT = 150;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
          setAvatarUrl(compressedDataUrl);
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    setSaveError(null);
    try {
      await updateUserProfile({
        displayName: displayName.trim() || user.displayName,
        username: username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_') || user.username,
        bio: bio.trim(),
        avatarBg,
        avatarUrl,
      });
      triggerConfetti();
      navigateToTab('profile');
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : 'Your profile could not be saved. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Page width="narrow">
      <PageHeader
        eyebrow="Profile"
        title="Edit profile"
        actions={
          <ButtonLink href={TAB_PAGES.profile} size="sm" variant="ghost">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Profile
          </ButtonLink>
        }
      />

      <Section>
        <form onSubmit={handleSubmit} className="space-y-5">
          {saveError && (
            <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-950/30 p-3 text-sm text-rose-200">
              Profile was not saved: {saveError}
            </p>
          )}
          <Field label="Username" htmlFor="username" hint="Unique handle (alphanumeric and underscores only).">
            <input
              id="username"
              type="text"
              required
              disabled={isSaving}
              value={username}
              onChange={event => setUsername(event.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Display name" htmlFor="display-name">
            <input
              id="display-name"
              type="text"
              required
              disabled={isSaving}
              value={displayName}
              onChange={event => setDisplayName(event.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Bio" htmlFor="bio" hint="One line about what you are working on.">
            <textarea
              id="bio"
              rows={3}
              disabled={isSaving}
              value={bio}
              onChange={event => setBio(event.target.value)}
              className={`${inputClass} resize-y`}
            />
          </Field>

          <Field label="Profile Photo" htmlFor="profile-photo" hint="Upload your own profile photo (automatically compressed to save memory).">
            <div className="flex items-center gap-4">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar preview" className="h-14 w-14 rounded-full object-cover border border-emerald-500/40" />
              ) : (
                <div className={`flex h-14 w-14 items-center justify-center rounded-full ${avatarBg} text-white font-bold text-lg`}>
                  {displayName.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="flex-1">
                <input
                  id="profile-photo"
                  type="file"
                  accept="image/*"
                  disabled={isSaving}
                  onChange={handleImageUpload}
                  className="block w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-500/15 file:text-emerald-300 hover:file:bg-emerald-500/25 cursor-pointer"
                />
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={() => setAvatarUrl('')}
                    className="mt-1 text-[11px] text-rose-400 hover:underline"
                  >
                    Remove photo
                  </button>
                )}
              </div>
            </div>
          </Field>

          <fieldset>
            <legend className="mb-2 block text-xs font-medium text-slate-300">Avatar colour</legend>
            <div className="flex flex-wrap items-center gap-2">
              {AVATAR_COLORS.map(color => {
                const selected = avatarBg === color;
                return (
                  <button
                    key={color}
                    type="button"
                    disabled={isSaving}
                    aria-label={color.replace('bg-', '').replace('-600', '')}
                    aria-pressed={selected}
                    onClick={() => setAvatarBg(color)}
                    className={`h-8 w-8 rounded-full ${color} transition-transform ${
                      selected ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-slate-950' : 'hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
          </fieldset>

          <div className="flex items-center justify-end gap-2 border-t border-slate-800 pt-5">
            <ButtonLink href={TAB_PAGES.profile} variant="ghost">
              Cancel
            </ButtonLink>
            <Button type="submit" variant="primary" disabled={isSaving}>
              {isSaving ? 'Saving…' : 'Save changes'}
            </Button>
          </div>
        </form>
      </Section>
    </Page>
  );
};
