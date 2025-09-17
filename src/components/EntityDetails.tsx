import { useParams } from "react-router";
import getEntityDetailsById from "../utils/getEntityDetailsById";
import { Card } from "./Card";
import BreadcrumbList from "./BreadcrumbList";

const EntityDetails = () => {
  const { id } = useParams<{ id: string }>();

  const entity = getEntityDetailsById(id!);

  return (
    <div>
      <h2>Entity Details</h2>
      <BreadcrumbList />
      <Card entity={entity!} />
    </div>
  );
};

export default EntityDetails;
