import type { Group, Rule } from "../types";
import RuleComponent from "../components/RuleComponent";

type Props = {
  group: Group;
  onChange: (group: Group) => void;
  onDelete?: () => void;
};

export default function GroupComponent({ group, onChange, onDelete }: Props) {
  const updateOperator = (op: "AND" | "OR") => {
    onChange({ ...group, operator: op });
  };

  const addRule = () => {
    const newRule: Rule = {
      type: "rule",
      field: "Price",
      operator: ">",
      value: "",
    };

    onChange({
      ...group,
      children: [...group.children, newRule],
    });
  };

  const addGroup = () => {
    const newGroup: Group = {
      type: "group",
      operator: "AND",
      children: [],
    };

    onChange({
      ...group,
      children: [...group.children, newGroup],
    });
  };

  const updateChild = (index: number, newChild: any) => {
    const updated = [...group.children];
    updated[index] = newChild;
    onChange({ ...group, children: updated });
  };

  const deleteChild = (index: number) => {
    const updated = group.children.filter((_, i) => i !== index);
    onChange({ ...group, children: updated });
  };

  return (
    <div className="group">
      <div className="group-header">
        <select
          value={group.operator}
          onChange={(e) => updateOperator(e.target.value as "AND" | "OR")}
        >
          <option value="AND">AND</option>
          <option value="OR">OR</option>
        </select>

        <button onClick={addRule}>+ Add Rule</button>

        {onDelete && (
          <button className="delete-btn" onClick={onDelete}>
            Delete Group
          </button>
        )}
      </div>

      <div className="group-body">
        {group.children.map((child, index) => {
          if (child.type === "rule") {
            return (
              <RuleComponent
                key={index}
                rule={child}
                onChange={(r) => updateChild(index, r)}
                onDelete={() => deleteChild(index)}
              />
            );
          }

          return (
            <GroupComponent
              key={index}
              group={child}
              onChange={(g) => updateChild(index, g)}
              onDelete={() => deleteChild(index)}
            />
          );
        })}
      </div>

      <div className="group-footer">
        <button onClick={addRule}>+ Add Rule</button>
        <button onClick={addGroup}>+ Add Group</button>
      </div>
    </div>
  );
}
