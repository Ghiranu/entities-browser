type Breadcrumb = { id: string; name: string };

type BreadcrumbsContextType = {
  breadcrumbs: Breadcrumb[];
  setBreadcrumbs: (breadcrumbs: Breadcrumb[]) => void;
  handlePopBreadcrumb: (id: string) => void;
  handleAppendBreadcrumb: (id: string) => void;
};

import { createContext, useState } from "react";
import getEntityDetailsById from "../utils/getEntityDetailsById";

const BreadcrumbsContext = createContext<BreadcrumbsContextType>({
  breadcrumbs: [],
  setBreadcrumbs: () => {},
  handlePopBreadcrumb: () => {},
  handleAppendBreadcrumb: () => {},
});

const BreadcrumbsProvider = ({ children }: { children: React.ReactNode }) => {
  const [breadcrumbs, setBreadcrumbs] = useState<
    { id: string; name: string }[]
  >([{ id: "", name: "Home" }]);

  const handleUpdateBreadcrumbs = (
    newCrumbs: { id: string; name: string }[]
  ) => {
    console.log(newCrumbs, "newCrumbs");
    setBreadcrumbs(newCrumbs);
  };

  const handlePopBreadcrumb = (id: string) => {
    setBreadcrumbs((prev) => {
      const index = prev.findIndex((crumb) => crumb.id === id);
      if (index === -1) return prev;
      return prev.slice(0, index + 1);
    });
  };

  const handleAppendBreadcrumb = (id: string) => {
    const entityDetails = getEntityDetailsById(id);

    if (entityDetails) {
      const newCrumb = {
        id: entityDetails.id,
        name: entityDetails.properties.name,
      };

      setBreadcrumbs([...breadcrumbs, newCrumb]);
    }
  };

  return (
    <BreadcrumbsContext.Provider
      value={{
        breadcrumbs,
        setBreadcrumbs: handleUpdateBreadcrumbs,
        handlePopBreadcrumb,
        handleAppendBreadcrumb,
      }}
    >
      {children}
    </BreadcrumbsContext.Provider>
  );
};

export { BreadcrumbsContext, BreadcrumbsProvider };
