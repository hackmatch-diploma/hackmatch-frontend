export type ProfilePreferences = {
  skills: string[];
  experience: number;
  preferredRoles: string[];
  interests: string[];
};

export type ParticipantProfile = ProfilePreferences & {
  availability: string[];
  matchingOptIn: boolean;
};

export type PreferenceField = Exclude<keyof ProfilePreferences, 'experience'>;
