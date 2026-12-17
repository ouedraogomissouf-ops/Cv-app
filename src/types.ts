export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  details: string;
}

export interface CV {
  name: string;
  title: string;
  email: string;
  phone: string;
  city: string;
  profile: string;
  skills: string;
  experiences: Experience[];
}

export const emptyCV: CV = {
  name: "", title: "", email: "", phone: "", city: "",
  profile: "", skills: "", experiences: [],
};
