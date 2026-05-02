import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  Button,
  Pagination,
  Box,
  Badge
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

import { fetchNotifications } from "./api/notifications";
import { Log } from "./utils/logger";

const colors = {
  blueSlate: "#4F6D7A",
  paleSky: "#C0D6DF",
  aliceBlue: "#DBE9EE",
  smartBlue: "#4A6FA5",
  balticBlue: "#166088",
};

const typeColors = {
  Placement: colors.balticBlue,
  Result: colors.smartBlue,
  Event: colors.blueSlate,
};

const typeLabels = {
  Placement: "Placement",
  Result: "Result",
  Event: "Event",
};

function NotificationCard({ item, isRead, onRead }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      onClick={() => onRead(item.ID)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: "pointer",
        opacity: isRead ? 0.65 : 1,
        borderRadius: "12px",
        border: `1px solid ${isRead ? colors.paleSky : colors.smartBlue}`,
        borderLeft: `5px solid ${typeColors[item.Type] || colors.blueSlate}`,
        backgroundColor: isRead ? "#f5f9fb" : "#fff",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-3px)" : "translateY(0px)",
        boxShadow: hovered
          ? "0 8px 24px rgba(22, 96, 136, 0.22)"
          : isRead
          ? "none"
          : "0 2px 10px rgba(22, 96, 136, 0.12)",
      }}
    >
      <CardContent style={{ paddingBottom: "16px" }}>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <Chip
            label={typeLabels[item.Type] || item.Type}
            size="small"
            style={{
              backgroundColor: typeColors[item.Type] || colors.blueSlate,
              color: "#fff",
              fontWeight: 700,
              fontSize: "0.75rem",
              borderRadius: "8px",
            }}
          />
          <Chip
            label={isRead ? "Read" : "New"}
            size="small"
            style={{
              backgroundColor: isRead ? "#e0e0e0" : colors.paleSky,
              color: isRead ? "#757575" : colors.balticBlue,
              fontWeight: 600,
              fontSize: "0.72rem",
            }}
          />
        </div>

        <Typography
          variant="body1"
          style={{
            color: "#222",
            fontWeight: isRead ? 400 : 500,
            marginBottom: "8px",
            lineHeight: 1.6,
          }}
        >
          {item.Message}
        </Typography>

        <Typography variant="caption" style={{ color: colors.blueSlate }}>
          🕐 {item.Timestamp}
        </Typography>

      </CardContent>
    </Card>
  );
}

function App() {
  const [notifications, setNotifications] = useState([]);
  const [readNotifications, setReadNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const notificationsPerPage = 5;

  useEffect(() => {
    const getData = async () => {
      await Log("frontend", "info", "page", "Fetching notifications");
      const data = await fetchNotifications();

      const priority = { Placement: 3, Result: 2, Event: 1 };
      const sorted = data.sort(
        (a, b) => priority[b.Type] - priority[a.Type]
      );

      setNotifications(sorted);
    };

    getData();
  }, []);

  const markAsRead = (id) => {
    if (!readNotifications.includes(id)) {
      setReadNotifications([...readNotifications, id]);
    }
  };

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((item) => item.Type === filter);

  const startIndex = (page - 1) * notificationsPerPage;
  const paginatedNotifications = filteredNotifications.slice(
    startIndex,
    startIndex + notificationsPerPage
  );

  const unreadCount = notifications.filter(
    (n) => !readNotifications.includes(n.ID)
  ).length;

  return (
    <Box
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: colors.aliceBlue,
        paddingTop: "40px",
        paddingBottom: "40px",
        boxSizing: "border-box",
      }}
    >
      <Container maxWidth="md">

        {/* Header */}
        <Box
          style={{
            backgroundColor: colors.balticBlue,
            borderRadius: "12px",
            padding: "24px 32px",
            marginBottom: "32px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsIcon style={{ fontSize: 36, color: "#fff" }} />
            </Badge>
            <div>
              <Typography
                variant="h5"
                style={{
                  fontWeight: "bold",
                  color: "#fff",
                  letterSpacing: "0.5px",
                }}
              >
                Campus Notifications
              </Typography>
              <Typography variant="caption" style={{ color: colors.paleSky }}>
                {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
              </Typography>
            </div>
          </div>
        </Box>

        {/* Filter Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
            marginBottom: "32px",
          }}
        >
          {["All", "Placement", "Result", "Event"].map((type) => (
            <Button
              key={type}
              variant={filter === type ? "contained" : "outlined"}
              onClick={() => {
                setFilter(type);
                setPage(1);
              }}
              style={{
                borderRadius: "20px",
                padding: "6px 24px",
                textTransform: "none",
                fontWeight: 600,
                fontSize: "0.85rem",
                backgroundColor: filter === type ? colors.smartBlue : "transparent",
                color: filter === type ? "#fff" : colors.blueSlate,
                borderColor: filter === type ? colors.smartBlue : colors.blueSlate,
              }}
            >
              {type}
            </Button>
          ))}
        </div>

        {/* Notification Cards */}
        <Stack spacing={2}>
          {paginatedNotifications.map((item) => {
            const isRead = readNotifications.includes(item.ID);
            return (
              <NotificationCard
                key={item.ID}
                item={item}
                isRead={isRead}
                onRead={markAsRead}
              />
            );
          })}
        </Stack>

        {/* Pagination */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "40px",
            marginBottom: "20px",
          }}
        >
          <Pagination
            count={Math.ceil(
              filteredNotifications.length / notificationsPerPage
            )}
            page={page}
            onChange={(event, value) => setPage(value)}
            color="primary"
          />
        </div>

      </Container>
    </Box>
  );
}

export default App;