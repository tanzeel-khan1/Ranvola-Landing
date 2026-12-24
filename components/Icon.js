import {
  LuHouse, LuUsers, LuStar, LuReceiptText, LuPenLine, LuFileText,
  LuLightbulb, LuMail, LuClock, LuLock, LuShieldCheck, LuShare2,
  LuSend, LuUserCheck, LuLayoutDashboard, LuFolder, LuMessageSquare,
} from "react-icons/lu";

const icons = {
  home: LuHouse, users: LuUsers, star: LuStar, invoice: LuReceiptText,
  pen: LuPenLine, contract: LuFileText, bulb: LuLightbulb, mail: LuMail,
  clock: LuClock, lock: LuLock, shield: LuShieldCheck, share: LuShare2,
  send: LuSend, usercheck: LuUserCheck, layout: LuLayoutDashboard,
  folder: LuFolder, message: LuMessageSquare,
};

export default function Icon({ name, small }) {
  const SymbolIcon = icons[name];
  return (
    <span className={small ? "ico sm" : "ico"} aria-hidden="true">
      <SymbolIcon />
    </span>
  );
}