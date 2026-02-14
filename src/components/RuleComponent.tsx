import type { Rule } from "../types";

type Props = {
  rule: Rule;
  onChange: (rule: Rule) => void;
  onDelete: () => void;
};

export default function RuleComponent({ rule, onChange, onDelete }: Props) {
  return (
    <div className="rule">
      <select
        value={rule.field}
        onChange={(e) => onChange({ ...rule, field: e.target.value })}
      >
        <option>Price</option>
        <option>Category</option>
        <option>Rating</option>
      </select>

      <select
        value={rule.operator}
        onChange={(e) => onChange({ ...rule, operator: e.target.value })}
      >
        <option>&gt;</option>
        <option>&lt;</option>
        <option>=</option>
        <option>!=</option>
        <option>&gt;=</option>
        <option>&lt;=</option>
        <option>contains</option>
      </select>

      <input
        value={rule.value}
        onChange={(e) => onChange({ ...rule, value: e.target.value })}
      />

      <button className="delete-btn" onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}
