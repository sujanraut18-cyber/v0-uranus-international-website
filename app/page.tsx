import "./home.css"
import WhatsAppButton from "@/components/whatsapp-button"
import { HOME_HTML } from "./home-content"

export default function Home() {
  return (
    <div className="uie">
      <WhatsAppButton />
      <div dangerouslySetInnerHTML={{ __html: HOME_HTML }} />
    </div>
  )
}
