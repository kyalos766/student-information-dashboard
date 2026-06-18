import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Collapse,
  TextField,
  useMediaQuery,
  Divider,
  Chip,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";
import { ExpandLess, ExpandMore, Dashboard as DashboardIcon, People, Assessment } from "@mui/icons-material";
import { useMemo, useState } from "react";
import { announcements, students } from "../data/quickData";
import { useTheme } from "@mui/material/styles";

const menuItems = [
  { label: "Dashboard", to: "/", glyph: "DA", color: "#1976d2", icon: <DashboardIcon /> },
  { label: "Students", to: "/students", glyph: "ST", color: "#2e7d32", icon: <People /> },
  { label: "Teachers", to: "/teachers", glyph: "TE", color: "#7c3aed" },
  { label: "Classes", to: "/classes", glyph: "CL", color: "#ed6c02" },
  { label: "Fees", to: "/fees", glyph: "FE", color: "#d32f2f" },
  { label: "Exams", to: "/exams", glyph: "EX", color: "#7c3aed" },
  { label: "Reports", to: "/reports", glyph: "RP", color: "#00897b", icon: <Assessment /> },
];

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const [openProfiles, setOpenProfiles] = useState(false);
  const [search, setSearch] = useState("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleClick = () => {
    setOpenProfiles((open) => !open);
  };

  const filteredStudents = useMemo(
    () =>
      students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const latestAnnouncement = announcements[0];

  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={isMobile ? mobileOpen : true}
      onClose={() => setMobileOpen(false)}
      sx={{
        width: 270,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 270,
          boxSizing: "border-box",
          backgroundColor: "#ffffff",
          color: "#111827",
          borderRight: "1px solid #e5e7eb",
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          School Admin
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Student Information Dashboard
        </Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem disablePadding key={item.to}>
            <ListItemButton component={Link} to={item.to}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                {item.icon || <NavGlyph label={item.glyph} color={item.color} />}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          Quick Profiles
        </Typography>
        <TextField
          fullWidth
          size="small"
          placeholder="Search student..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </Box>
      <ListItem disablePadding>
        <ListItemButton onClick={handleClick}>
          <ListItemText primary="Profiles" />
          {openProfiles || search ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </ListItem>
      <Collapse in={openProfiles || Boolean(search)} timeout="auto" unmountOnExit>
        <List component="div" disablePadding sx={{ maxHeight: 260, overflow: "auto" }}>
          {filteredStudents.map((student) => (
            <ListItem disablePadding key={student.id}>
              <ListItemButton component={Link} to={`/students/${student.id}`} sx={{ pl: 4 }}>
                <ListItemText primary={student.name} secondary={student.className} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Collapse>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          Latest Notice
        </Typography>
        <Chip
          label={latestAnnouncement.priority}
          color={latestAnnouncement.priority === "High" ? "error" : "primary"}
          size="small"
          sx={{ mb: 1 }}
        />
        <Typography variant="body2" sx={{ fontWeight: 700 }}>
          {latestAnnouncement.title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {latestAnnouncement.date}
        </Typography>
      </Box>
    </Drawer>
  );
}

function NavGlyph({ label, color }) {
  return (
    <Box
      sx={{
        width: 28,
        height: 28,
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: `${color}18`,
        color,
        fontWeight: 800,
        fontSize: 12,
      }}
    >
      {label}
    </Box>
  );
}
