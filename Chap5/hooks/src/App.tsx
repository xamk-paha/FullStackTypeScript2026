import { useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import "./App.css";
import type { UserType } from "./Home";
import Awaitable from "./Awaitable";
import DeferredValue from "./DeferredValue";
import Transitioner from "./Transitioner";
import UserForm from "./UserForm";
import { OptimisticMessages } from "./OptimisticMessages";

async function fetchData(url: string) {
  const response = await fetch(url);
  const users = await response.json();
  return (Array.isArray(users) ? users : [users]) as UserType[];
}

// Suspense + use example (book section "Suspense and use").
export function SuspenseExample() {
  const [id, setId] = useState("");
  const idToGet = `https://jsonplaceholder.typicode.com/posts/${id}`;
  const fetchPromise = useMemo(() => fetchData(idToGet), [idToGet]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setId(e.target.value);
  };

  return (
    <>
      id: <input type="text" value={id} onChange={onChange} />
      <Awaitable fetchPromise={fetchPromise} />
    </>
  );
}

// The book swaps App's returned JSX for each example in turn. The last
// one in the chapter is OptimisticMessages; the earlier ones are kept
// here so you can switch by changing the returned component.
const examples = {
  suspense: SuspenseExample,
  deferredValue: DeferredValue,
  transitioner: Transitioner,
  userForm: UserForm,
  optimistic: OptimisticMessages,
};

function App() {
  const Example = examples.optimistic;
  return <Example />;
}

export default App;
