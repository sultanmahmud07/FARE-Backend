export type ILocation = {
  id: string;
  name: string;
  level: string;
  parent?: string | null;
  parent_id: string;
};

export type ILocationFilter = {
  searchTerm?: string;
};
