
export interface Article {
  id?: string;
  title: string;
  content: string;
  eyecatchImage: string; // base64 encoded string
}

export interface Source {
  uri: string;
  title: string;
}
