import { useState } from "react";
import type { Group } from "./types";
import GroupComponent from "./components/GroupComponent";

function App() {
  const [condition, setCondition] = useState<Group>({
    type: "group",
    operator: "AND",
    children: [],
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>Condition Builder</h2>

      <GroupComponent
        group={condition}
        onChange={setCondition}
      />

      <h3>JSON Preview</h3>
      <pre>{JSON.stringify(condition, null, 2)}</pre>
    </div>
  );
}

export default App;
