import UserList from "./components/userList"
import { data } from "./data/index"
import {Header} from "./components/header/index"
import {Footer} from "./components/footer/index"

function App() {
    return (
        <div>
            <Header />
            <UserList data={data} />
            <Footer />

        </div>
    )
}

export default App