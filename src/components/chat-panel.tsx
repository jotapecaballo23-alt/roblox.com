import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type ChatFriend = {
  name: string;
  avatarUrl?: string;
};

const chatFriends: ChatFriend[] = [
  {
    name: "ll90ll",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-BAABD42C23E481D6EC669CF6331386C4-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "quirino4486",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-054C75BB091F7C477849FD7BBDA3272F-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "CHERRY",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-313DBDE9A8CB2A117DA0019A1CC15C3C-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "Yaremixita",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-FF35A81CB5506679459D38BE31F52320-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "IVANZZZZZ129",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-F8444CB70957C84B86971C3BD9AC5475-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "eltorpedo2203",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-AD1102DEFFCADED2BF1507344B3D4BE3-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
];

function ChatSearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 588 30 30"
      fill="none"
      stroke="#6a6f81"
      strokeWidth="2"
      aria-hidden="true"
    >
      <g id="search-white">
        <circle cx="12" cy="600" r="8" />
        <line x1="24" y1="612" x2="19" y2="607" />
      </g>
    </svg>
  );
}

function CreateChatGroupIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 28 28"
      fill="none"
      stroke="#393b3d"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g id="create-chat-group">
        <circle cx="14" cy="8" r="4" />
        <path d="M16 22.8c-.6.1-1.3.2-2 .2-3.8 0-6-2-6-2s.2-4.2 1-5 5-1 5-1 4.2.2 5 1c.2.2.3.5.5 1" />
        <path d="M8 13c-1.7 0-3-1.3-3-3 0-1.3.8-2.4 2-2.8M8 13c-.7.1-3.4 1.6-3.7 1.9C3.7 15.6 3 19 3 19s.9.8 2 1M20 13c1.7 0 3-1.3 3-3 0-1.3-.8-2.4-2-2.8M20 13c.7.1 3.4 1.6 3.7 1.9M19 21h6M22 18v6" />
      </g>
    </svg>
  );
}

export function ChatPanel() {
  const [mounted, setMounted] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [query, setQuery] = useState("");
  const visibleFriends = chatFriends.filter((friend) =>
    friend.name.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <aside
      className={`fixed z-[40] w-[280px] overflow-hidden rounded-tl-md border-y border-[#d1d3d8] bg-[#f7f7f8] shadow-[0_0_5px_rgba(0,0,0,0.18)] transition-[height] duration-150 ${
        isMinimized ? "h-[34px]" : "h-[360px]"
      }`}
      style={{
        position: "fixed",
        right: 5,
        bottom: 0,
      }}
      aria-label="Chat"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsMinimized((prev) => !prev)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsMinimized((prev) => !prev);
          }
        }}
        className="flex h-[34px] w-full cursor-pointer select-none items-center justify-between bg-white px-4 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[14px] text-[#202227] hover:bg-[#fafafa]"
      >
        <span>Chat</span>
        <span
          className="flex items-center gap-3 text-[#393b3d]"
          onClick={(event) => event.stopPropagation()}
        >
          <CreateChatGroupIcon />
        </span>
      </div>

      <div className={`h-[326px] w-full bg-[#f7f7f8] pt-1 ${isMinimized ? "hidden" : "block"}`}>
        <label className="flex h-[31px] w-full items-center gap-2 rounded-md bg-[#d9dce4] px-3 text-[#6a6f81]">
          <span className="shrink-0">
            <ChatSearchIcon />
          </span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-light leading-4 text-[#494d5a] outline-none placeholder:text-[#494d5a]"
            placeholder="Buscar amigos"
            aria-label="Buscar amigos en el chat"
          />
        </label>
        <div className="chat-friend-list mx-[5px] mt-1 h-[287px] overflow-x-hidden overflow-y-auto">
          {visibleFriends.map((friend) => (
            <button
              type="button"
              key={friend.name}
              className="relative flex h-[49px] w-[270px] items-center gap-3 text-left transition-colors hover:bg-[#e3e3e5]"
            >
              <span className="size-8 shrink-0 overflow-hidden rounded-full bg-[#e5e7ee]">
                {friend.avatarUrl && (
                  <img
                    src={friend.avatarUrl}
                    alt=""
                    className="size-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </span>
              <span className="min-w-0 flex-1 truncate font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[14px] text-[#6a6f81]">
                {friend.name}
              </span>
              <span className="mt-5 mr-[30px] shrink-0 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[10px] font-medium leading-3 text-[#6a6f81]">
                Yesterday
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[44px] h-px w-[212px] bg-[#d1d3d8]"
              />
            </button>
          ))}
        </div>
      </div>
    </aside>,
    document.body,
  );
}
