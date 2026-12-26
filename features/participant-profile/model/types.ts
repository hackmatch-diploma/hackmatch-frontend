export type ProfilePreferences = {
  skills: string[];
  experience: number;
  preferredRoles: string[];
  interests: string[];
  availability: string[];
  matchingOptIn: boolean;
};

export type ParticipantProfile = ProfilePreferences;

export type PreferenceField = Exclude<keyof ProfilePreferences, 'experience' | 'matchingOptIn'>;
