import React, { useState } from "react";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean | "single";
  onRowSelect?: (selectedRows: T[]) => void;
}


export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedRows, setSelectedRows] = useState<T[]>([]);


  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }
      const aStr = String(aVal ?? "");
      const bStr = String(bVal ?? "");
      return sortOrder === "asc"
        ? aStr.localeCompare(bStr)
        : bStr.localeCompare(aStr);
    });
  }, [data, sortKey, sortOrder]);


  const toggleRow = (row: T) => {
    let next: T[];

    if (selectable === "single") {
    
      next = [row];
    } else {
      
      const exists = selectedRows.includes(row);
      next = exists
        ? selectedRows.filter((r) => r !== row)
        : [...selectedRows, row];
    }

    setSelectedRows(next);
    onRowSelect?.(next);
  };


  if (loading) return <p className="text-center py-4">Loading...</p>;
  if (!data || data.length === 0) return <p className="text-center py-4">No data available</p>;

  return (
    <table className="min-w-full border border-gray-300 rounded-md overflow-hidden">
      <thead className="bg-black-100">
        <tr>
          {selectable && <th className="px-4 py-2  text-white">Select</th>}
          {columns.map((col) => (
            <th
              key={col.key}
              className={`px-4 py-2  ${col.sortable ? "cursor-pointer hover:underline" : ""} text-left`}
              onClick={() => col.sortable && handleSort(col.dataIndex)}
              aria-sort={
                sortKey === col.dataIndex
                  ? sortOrder === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"
              }
              scope="col"
            >
              {col.title}
              {col.sortable && sortKey === col.dataIndex && (
                <span>{sortOrder === "asc" ? " ▲" : " ▼"}</span>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row, idx) => (
          <tr key={idx} className="border-t hover:bg-black-50 transition">
            {selectable && (
              <td className="px-4 py-2">
                {selectable === "single" ? (
                  <input
                    type="radio"
                    name="row-select"
                    checked={selectedRows.includes(row)}
                    onChange={() => toggleRow(row)}
                  />
                ) : (
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(row)}
                    onChange={() => toggleRow(row)}
                  />
                )}
              </td>
            )}
            {columns.map((col) => (
              <td key={col.key} className="px-4 py-2">
                {String(row[col.dataIndex])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
