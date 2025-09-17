import { Box } from "@mui/material";
import { SimpleCard } from "../components/Card";
import entities from "../entities.json";

const EntityList = () => {
  return (
    <div>
      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
        {entities.map((entity) => (
          <SimpleCard entity={entity} key={entity.id} />
        ))}
      </Box>
    </div>
  );
};

export default EntityList;
