    export default function UserProfile({params}: {params: {id: string}}) {
        return(
            <div className="flex flex-col items-center justify-center min-h-screen py-2">
                <h1>Profile Page</h1>
                <hr />
                <p>Welcome to your profile! {params.id}</p>
            </div>
        )
    }