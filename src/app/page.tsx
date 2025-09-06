import NotesView from "@/view/NotesView";

export default function Home() {
    return (
        <div className="w-screen h-screen px-6 py-6 overflow-y-auto">
            <NotesView />
        </div>
    );
}
