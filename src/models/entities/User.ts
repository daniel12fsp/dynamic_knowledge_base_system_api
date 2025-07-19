export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "Admin" | "Editor" | "Viewer";
  createdAt: Date;
}
