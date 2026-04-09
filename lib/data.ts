import profileDataJSON from '../profile-data.json';
import { ProfileData } from '../types';

// We cast the imported JSON to our defined ProfileData type
export const profileData = profileDataJSON as ProfileData;
