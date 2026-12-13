import ConversationClient from "../../components/ConversationClient";

export function generateStaticParams() {
  return ["mayak.vybz", "djnayah", "kevmomo", "sarah.b", "ricoflow", "anaisj"].map((username) => ({ username }));
}
export default async function Conversation({params}:{params:Promise<{username:string}>}){const {username}=await params;return <ConversationClient username={username}/>}