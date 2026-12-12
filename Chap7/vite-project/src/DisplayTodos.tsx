import { Suspense, useState, useTransition } from "react";
import type { ChangeEvent, MouseEvent, ReactNode } from "react";
import UserTodos from "./UserTodos";
import { getUsersTodos } from "./Api";

const DisplayTodos = () => {
  const [txt, setTxt] = useState("");
  const [msg, setMsg] = useState("");
  // The book types this as ReturnType<typeof UserTodos>; with current
  // @types/react that resolves to ReactNode.
  const [todoControl, setTodoControl] = useState<ReactNode>();
  const [_isPending, startTransition] = useTransition();

  const onChangeTxt = (e: ChangeEvent<HTMLInputElement>) => {
    setTxt(e.target.value);
  };

  const onClickShowMsg = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setMsg(`Welcome to React testing, ${txt}`);
    startTransition(async () => {
      setTodoControl(<UserTodos todosPromise={getUsersTodos(txt)} />);
    });
  };

  return (
    <form>
      <div>
        <label>Enter your username</label>
      </div>
      <div>
        <input data-testid="user-input" value={txt} onChange={onChangeTxt} />
        <div>
          <button data-testid="input-submit" onClick={onClickShowMsg}>
            Show Message & Data
          </button>
        </div>
        <div>
          <label data-testid="final-msg">{msg}</label>
        </div>
        <Suspense fallback={<div>Loading user's todos ...</div>}>
          {todoControl}
        </Suspense>
      </div>
    </form>
  );
};
export default DisplayTodos;
