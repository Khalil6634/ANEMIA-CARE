import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Calendar, LogOut } from "lucide-react";

export interface ItemsDropDown {
  DropdownLabel: string;
  DropdownMenuItem: string;
  icon: React.ReactElement;
}

interface PropsDropdown {
  OpenFunction: () => void;
  props: ItemsDropDown[];
  open:boolean;
}

const Dropdown = (props: PropsDropdown) => {
  return (
    <DropdownMenu open={props.open} onOpenChange={props.OpenFunction}>
      <DropdownMenuTrigger />
      <DropdownMenuContent className="w-60" align="start">
        <DropdownMenuItem className={"space-x-1"}>
          <DropdownMenuShortcut className="space-x-3 flex">
            <div className="bg-rose-500/50 rounded-full p-2">
              <User className="text-rose-900"/>
            </div>
          </DropdownMenuShortcut>
            <div className="flex w-full flex-col">
                <p className="text-xs">Khalil Gibran</p>
                <p className="text-[9px]">mochamadkhalilgibran@gmail.com</p>
            </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem className={"text-xs"}>
            Profile
            <DropdownMenuShortcut>
              <User />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className={"text-xs"}>
            Calendar
            <DropdownMenuShortcut>
              <Calendar />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className={"text-xs"}>
          Logout
          <DropdownMenuShortcut>
            <LogOut size={5} />
          </DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Dropdown;
