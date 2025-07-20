export interface User {
  id: string;
  name: string;
  email: string;
  hashedPassword: string;
  role: "Admin" | "Editor" | "Viewer";
  createdAt: Date;
  updatedAt: Date;
}
