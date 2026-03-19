export type LanguageEnum = 'English' | 'Hindi';
export type CourseEnum = 'UPSC' | 'MPPSC' | 'SSC' | 'Banking';

export interface UserI {
  id: number;

  mobile: string;
  name: string;
  email?: string | null;
  password?: string | null;
  city?: string | null;
  country: string;

  language?: LanguageEnum | null;
  course?: CourseEnum | null;

  is_profile_completed: boolean;
  is_course_selected: boolean;

  created_at: Date;
  updated_at: Date;
}