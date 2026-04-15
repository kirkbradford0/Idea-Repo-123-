export interface UserProfile {
  id: string;
  name: string;
  arrestDate: string;
  fmScore: number;
  employmentStatus: string;
  housingStatus: string;
  sobrietyDays: number;
  coachName: string;
  subscription: 'free' | 'pro';
  domains: {
    employment: number;
    housing: number;
    sobriety: number;
    education: number;
    community: number;
    financial: number;
  };
}

export interface Job {
  job_id: string;
  employer_name: string;
  role_title: string;
  location: string;
  state: string;
  offense_types_allowed: string[];
  ban_the_box: boolean;
  fm_score_minimum: number;
  apply_url: string;
  verified_at: string;
}

export interface NarrativeRequest {
  offense_type: string;
  time_served: string;
  context_statement: string;
  user_data: {
    name: string;
    fmScore: number;
    sobrietyDays: number;
    employmentStatus: string;
    coachName: string;
  };
}

export interface NarrativeResponse {
  letter_body: string;
  generated_at: string;
}
