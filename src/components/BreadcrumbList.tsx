import { use } from "react";
import { BreadcrumbsContext } from "../contexts/breadcrumbsContext";
import { Box } from "@mui/material";
import { Link } from "react-router";

const BreadcrumbList = () => {
  const { breadcrumbs, handlePopBreadcrumb } = use(BreadcrumbsContext);
  console.log(breadcrumbs, "breadcrumbs");
  return (
    <>
      {breadcrumbs.length > 0 && (
        <Box sx={{ marginBottom: 2 }}>
          {breadcrumbs.map((crumb, index) => {
            const isHomeBreadCrumb =
              crumb.name.toLowerCase() === "home" && crumb.id === "";
            return (
              <Link
                onClick={() => handlePopBreadcrumb(crumb.id)}
                key={crumb.id}
                to={isHomeBreadCrumb ? "/" : `/entity/${crumb.id}`}
                style={{
                  marginLeft: 8,
                  textDecoration: "none",
                  color: "#1976d2",
                }}
              >
                <span>
                  {crumb.name}
                  {index < breadcrumbs.length - 1 && " > "}
                </span>
              </Link>
            );
          })}
        </Box>
      )}
    </>
  );
};

export default BreadcrumbList;
