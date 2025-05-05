import { useState, createContext, useContext } from "react";

const UserContext = createContext();

function ComposantAvecUseContext() {
    const [user] = useState("MOUADILI");

    return (
        <UserContext.Provider value={user}>
            <h1 className="red">ComposantAvecUseContext</h1>
            <h1>Bonjour {user}</h1>
            <Component2 />
        </UserContext.Provider>
    );
}

function Component2() {
    return (
        <>
            <h1>Component 2</h1>
            <Component3 />
        </>
    );
}

function Component3() {
    return (
        <>
            <h1>Component 3</h1>
            <Component4 />
        </>
    );
}

function Component4() {
    return (
        <>
            <h1>Component 4</h1>
            <Component5 />
        </>
    );
}

function Component5() {
    const user = useContext(UserContext);

    return (
        <>
            <h1>Component 5</h1>
            <h2>Bonjour {user} une autre fois</h2>
        </>
    );
}

export default ComposantAvecUseContext;