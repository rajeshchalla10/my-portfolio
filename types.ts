
export interface Project {
  id: number;
  title: string;
  category: string;
  role: string;
  description: string;
  imageUrl: string;
  link?: string;
}

export interface JournalEntry {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  link?: string;
}
