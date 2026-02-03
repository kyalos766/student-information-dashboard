import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
  Collapse,
  TextField,
  useMediaQuery,
} from "@mui/material";
import { Link } from "react-router-dom";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useState } from "react";
import { students } from "../data/students";
import { useTheme } from "@mui/material/styles";

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const [openProfiles, setOpenProfiles] = useState(false);
  const [search, setSearch] = useState("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleClick = () => {
    setOpenProfiles(!openProfiles);
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      open={isMobile ? mobileOpen : true}
      onClose={() => setMobileOpen(false)}
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          backgroundColor: "#f5f5f5",
          color: "#000",
        },
      }}
    >
      <Typography variant="h6" sx={{ p: 2 }}>
        Dashboard
      </Typography>
      <List>
        <ListItem button component={Link} to="/">
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button component={Link} to="/students">
          <ListItemText primary="Students" />
        </ListItem>
        <ListItem button component={Link} to="/reports">
          <ListItemText primary="Reports" />
        </ListItem>

        {/* Profiles Dropdown */}
        <ListItem button onClick={handleClick}>
          <ListItemText primary="Profiles" />
          {openProfiles ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={openProfiles} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <TextField
              variant="outlined"
              size="small"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ m: 1, width: "90%" }}
            />
            {filteredStudents.map((s) => (
              <ListItem
                button
                key={s.id}
                component={Link}
                to={`/students/${s.id}`}
                sx={{ pl: 4 }}
              >
                <ListItemText primary={s.name} />
              </ListItem>
            ))}
          </List>
        </Collapse>
      </List>
    </Drawer>
  );
}