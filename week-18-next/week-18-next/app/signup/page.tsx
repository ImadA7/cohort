import axios from 'axios'

async function getuserdetails(){
    const response = await axios.get()
    return response.data
}

export default function Home(){
    const userdata= await getuserdetails();
    return (
        <div>
            {userdata.email}
        </div>
    )
}