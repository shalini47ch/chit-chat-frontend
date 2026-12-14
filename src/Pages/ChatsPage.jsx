import { ChatState } from "../Context/ChatProvider";
import { Box } from "@chakra-ui/react";
import SideDrawer from "../components/miscellaneous/SideDrawer";
import MyChats from "../components/MyChats";
import ChatBox from "../components/ChatBox";
import {useState} from "react"

const ChatsPage = () => {
  const { user } = ChatState();
  const [fetchAgain,setFetchAgain]=useState(false)
  return (
    <div className="chat-shell">
      {user && <SideDrawer />}
      <Box
        display="flex"
        justifyContent="space-between"
        w="100%"
        p={{ base: 0, md: "16px" }}
        gap={{ md: "16px" }}
        h={{ base: "calc(100vh - 64px)", md: "calc(100vh - 80px)" }}
      >
        {user && <MyChats />}
        {user && <ChatBox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />}
      </Box>
    </div>
  );
};
export default ChatsPage;
