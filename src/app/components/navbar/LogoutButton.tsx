"use client";

import { LogOut } from "lucide-react";
import { SecondaryButton } from "../buttons/Buttons";

type LogoutButtonProps = {
  action: () => Promise<void>;
};

export function LogoutButton({ action }: LogoutButtonProps) {
  return (
    <form action={action}>
      <SecondaryButton type="submit">
        <LogOut size={20} />
        Logout
      </SecondaryButton>
    </form>
  );
}
