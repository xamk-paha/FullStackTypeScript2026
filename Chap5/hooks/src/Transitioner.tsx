import { useEffect, useState, useTransition } from "react";
import type { MouseEvent } from "react";
import type { UserType } from "./Home";

// The book uses `enum SelectedItem`. This project's tsconfig has
// erasableSyntaxOnly enabled, which forbids enums, so an equivalent
// const object + union type is used instead.
const SelectedItem = {
  Default: 0,
  Users: 1,
  Message: 2,
} as const;
type SelectedItem = (typeof SelectedItem)[keyof typeof SelectedItem];

export default function Transitioner() {
  const [selectedItem, setSelectedItem] = useState<SelectedItem>(
    SelectedItem.Default
  );
  const [_isPending, startTransition] = useTransition();

  const onClickUsers = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    startTransition(() => {
      setSelectedItem(SelectedItem.Users);
    });
  };

  const onClickMessage = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    startTransition(() => {
      setSelectedItem(SelectedItem.Message);
    });
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "400px",
        }}
      >
        <button onClick={onClickUsers}>get users</button>
        <button onClick={onClickMessage}>show message</button>
      </div>
      <div>
        {selectedItem === SelectedItem.Default && <div>Start here</div>}{" "}
        {selectedItem === SelectedItem.Users && <UsersLoader />}
        {selectedItem === SelectedItem.Message && <ShowMessage />}
      </div>
    </div>
  );
}

// Final version from step 29: users held in local state and set from
// useEffect, demonstrating that this update is NOT interruptible.
export function UsersLoader() {
  const [users, setUsers] = useState<UserType[]>([]);

  useEffect(() => {
    const users = [];
    for (let i = 0; i < 200; i++) {
      users.push({
        userId: i,
        id: i,
        title: "Title A",
        body: "Body A",
      });
    }
    setUsers(users);
  }, []);

  return (
    <>
      {users?.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </>
  );
}

export function UserItem({ user }: { user: UserType }) {
  const start = Date.now();
  while (Date.now() - start < 10) {}
  return <div>{user.title}</div>;
}

export function ShowMessage() {
  return <div>Interrupt!</div>;
}
