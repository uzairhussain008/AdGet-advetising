export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  photoAlt?: string;
}

// Add verified team members here. Block stays hidden while empty.
export const teamMembers: TeamMember[] = [];
