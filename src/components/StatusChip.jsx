import { Chip } from "@mui/material";

export default function StatusChip({ status }) {
  const normalized = status?.toLowerCase();
  const colors = {
    active: "success",
    paid: "success",
    high: "error",
    medium: "warning",
    low: "info",
    inactive: "default",
    "on leave": "warning",
  };

  return <Chip label={status} color={colors[normalized] || "default"} size="small" />;
}
