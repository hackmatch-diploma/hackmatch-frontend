import type { ProfilePreferences } from '../model';
import { preferenceGroups, preferenceOptions } from '../model/preferences';

export function ProfileSummary({ profile }: { profile: ProfilePreferences }) {
  return (
    <aside
      aria-labelledby="profile-summary"
      className="border-border bg-primary/5 self-start rounded-xl border p-5"
    >
      <h2 id="profile-summary" className="font-semibold">
        Saved profile
      </h2>
      <dl className="mt-4 space-y-4 text-sm">
        {preferenceGroups.map(({ field, label, options }) => {
          const labels = preferenceOptions(options, profile[field]);
          return (
            <div key={field}>
              <dt className="text-secondary">{label}</dt>
              <dd className="mt-1 wrap-anywhere">
                {profile[field].map(value => labels.get(value)).join(', ') || 'None selected'}
              </dd>
            </div>
          );
        })}
        <div>
          <dt className="text-secondary">Automatic matching</dt>
          <dd className="mt-1">{profile.matchingOptIn ? 'Opted in' : 'Opted out'}</dd>
        </div>
        <div>
          <dt className="text-secondary">Years of experience</dt>
          <dd className="mt-1">{profile.experience}</dd>
        </div>
      </dl>
    </aside>
  );
}
