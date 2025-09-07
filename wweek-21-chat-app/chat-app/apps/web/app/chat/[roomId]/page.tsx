import { TextInput } from "@repo/ui/text-input";

export default function chatpage() {
    return <div style={{
        width:"100vw",
        height:"100vh",
        display:"flex",
        justifyContent:"space-between",
        flexDirection:"column",
    }}>
        <div> 
            chat room 

        </div>
        <div>
            <TextInput placeholder="chat here"></TextInput>
        </div>

    </div>
}