import { DataTable } from "./DataTable";
import type { Column } from "./DataTable";

interface User {
  id: number;
  name: string;
  email: string;
}

const columns: Column<User>[] = [
  { key: "id", title: "ID", dataIndex: "id", sortable: true },
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

const sampleData: User[] = [
  { id: 1, name: "bob", email: "bob@gmail.com" },
  { id: 2, name: "boos", email: "boos@gmail.com" },
  { id: 3, name: "boat", email: "boat@gmail.com" },
];

export default {
  title: "Components/DataTable",
  component: DataTable,
};

export const Default = {
  args: { data: sampleData, columns },
};

export const Sortable = {
  args: { data: sampleData, columns },
};

export const MultiSelect = {
  args: { data: sampleData, columns, selectable: true },
};

export const SingleSelect = {
  args: { data: sampleData, columns, selectable: "single" },
};

export const Loading = {
  args: { data: [], columns, loading: true },
};

export const Empty = {
  args: { data: [], columns },
};
