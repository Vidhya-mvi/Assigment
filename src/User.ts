// src/types/User.ts
export interface User {
  id: number;
  name: string;
  email: string;
}

// ✅ You can also export sample columns and data for reuse
import type { Column } from "./components/DataTable";

export const userColumns: Column<User>[] = [
  { key: "id", title: "ID", dataIndex: "id", sortable: true },
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

export const sampleUsers: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
];
