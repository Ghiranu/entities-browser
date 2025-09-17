import React, { use } from "react";
import { Card as MuiCard, CardContent, Typography, Stack } from "@mui/material";
import entities from "../entities.json";
import { Link } from "react-router";
import { BreadcrumbsContext } from "../contexts/breadcrumbsContext";

type Entity = (typeof entities)[number];

interface CardProps {
  entity: Entity;
}

const Card: React.FC<CardProps> = ({ entity }) => {
  const { handleAppendBreadcrumb } = use(BreadcrumbsContext);

  return (
    <MuiCard
      sx={{
        minWidth: 275,
        maxWidth: 600,
        width: "auto",
        height: "auto",
        margin: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ flex: 1, overflow: "auto" }}>
        <Typography variant="h6" gutterBottom>
          {entity.schema}
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          ID: {entity.id}
        </Typography>
        <Stack spacing={1}>
          {Object.entries(entity.properties).map(([key, value]) => (
            <div key={key}>
              <Typography variant="body2" component="span" fontWeight="bold">
                {key}:
              </Typography>
              {Array.isArray(value) ? (
                value.map((v, idx) =>
                  typeof v === "object" && v !== null && v.id ? (
                    <Link
                      key={idx}
                      onClick={() => handleAppendBreadcrumb(v.id)}
                      to={`/entity/${v.id}`}
                      style={{
                        marginLeft: 8,
                        textDecoration: "none",
                        color: "#1976d2",
                      }}
                    >
                      {v.id}
                    </Link>
                  ) : (
                    <span key={idx} style={{ marginLeft: 8 }}>
                      {String(v)}
                    </span>
                  )
                )
              ) : typeof value === "object" && value !== null && value.id ? (
                <Link
                  to={`/entity/${value.id}`}
                  onClick={() => handleAppendBreadcrumb(value.id)}
                  style={{
                    marginLeft: 8,
                    textDecoration: "none",
                    color: "#1976d2",
                  }}
                >
                  {value.id}
                </Link>
              ) : (
                <Typography variant="body2" component="span">
                  {" "}
                  {String(value)}{" "}
                </Typography>
              )}
            </div>
          ))}
        </Stack>
      </CardContent>
    </MuiCard>
  );
};

const SimpleCard: React.FC<CardProps> = ({ entity }) => {
  const { handleAppendBreadcrumb } = use(BreadcrumbsContext);

  return (
    <MuiCard
      sx={{
        minWidth: 275,
        maxWidth: 600,
        width: "auto",
        height: "auto",
        margin: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ flex: 1, overflow: "auto" }}>
        <Typography variant="h6" gutterBottom>
          {entity.schema}
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          ID: {entity.id}
        </Typography>
        <Stack spacing={1}>
          <Typography variant="body2" component="span" fontWeight="bold">
            name:{" "}
            {
              <Link
                to={`/entity/${entity.id}`}
                onClick={() => handleAppendBreadcrumb(entity.id)}
                style={{
                  marginLeft: 8,
                  textDecoration: "none",
                  color: "#1976d2",
                }}
              >
                {entity.properties.name}
              </Link>
            }
          </Typography>
        </Stack>
      </CardContent>
    </MuiCard>
  );
};

export { Card, SimpleCard };
