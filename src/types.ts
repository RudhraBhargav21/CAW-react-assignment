export type Operator = "AND" | "OR";

export type Rule = {
  type: "rule";
  field: string;
  operator: string;
  value: string;
};

export type Group = {
  type: "group";
  operator: Operator;
  children: (Rule | Group)[];
};
