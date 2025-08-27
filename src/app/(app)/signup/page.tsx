import { ReactElement } from "react";
import SignUpForm from "./components/SignUpForm";

export default async function page(): Promise<ReactElement> {
    return <div className="h-[calc(100vh-3rem)]">
        <SignUpForm></SignUpForm>
    </div>
    
}