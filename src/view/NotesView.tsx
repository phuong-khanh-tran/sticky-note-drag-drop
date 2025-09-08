"use client";

import Note from "@/components/Note";
import { getRandomColor } from "@/utils/colorHelper";
import { FC, useEffect, useRef, useState } from "react";

interface IPosition {
    x: number;
    y: number;
}
interface INoteItem {
    id: number;
    text: string;
    color: string;
    isDragging: boolean;
    position: IPosition;
    offset: IPosition;
}

const NotesView: FC = ({}) => {
    const [notes, setNotes] = useState<INoteItem[]>([]);
    const [onDragging, setOnDragging] = useState<boolean>(false);
    const notesRef = useRef<HTMLDivElement>(null);

    const addNote = () => {
        const last = notes[notes.length - 1];
        const offset = 30;

        const position = last ? { x: last.position.x + offset, y: last.position.y + offset } : { x: 0, y: 0 };
        const newNote = {
            id: Date.now(),
            text: "",
            color: getRandomColor(),
            position,
            isDragging: false,
            offset: { x: 0, y: 0 },
        };

        setNotes((prev) => [...prev, newNote]);
    };

    const removeNote = (id: number) => {
        setNotes((prev) => prev.filter((note) => note.id != id));
    };

    const bringNoteToFront = (id: number) => {
        setNotes((prev) => {
            const selectedNote = prev.find((note) => note.id === id);
            if (!selectedNote) return prev;

            const filter = prev.filter((note) => note.id != id);
            return [...filter, selectedNote];
        });
    };

    const onDivMouseDown = (id: number, e: React.MouseEvent<HTMLDivElement>) => {
        const selectedNote = notes.find((note) => note.id === id);
        if (!selectedNote) return;
        setOnDragging(true);
        bringNoteToFront(id);

        const offset = {
            x: e.clientX - selectedNote.position.x,
            y: e.clientY - selectedNote.position.y,
        };

        setNotes((prev) =>
            prev.map((note) => {
                return note.id === id ? { ...note, offset, isDragging: true } : note;
            })
        );
    };

    const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!onDragging) return;
        if (notes.every((note) => !note.isDragging)) {
            return;
        }

        setNotes((prev) =>
            prev.map((note) => {
                if (!note.isDragging) return note;

                const position = {
                    x: e.clientX - note.offset.x,
                    y: e.clientY - note.offset.y,
                };
                return { ...note, position };
            })
        );
    };

    const onMouseUp = () => {
        setOnDragging(false);
        setNotes((prev) => prev.map((note) => (note.isDragging ? { ...note, isDragging: false } : note)));
    };

    const onUpdate = (id: number, val: string) => {
        setNotes((prev) => prev.map((note) => (note.id === id ? { ...note, text: val } : note)));
    };

    useEffect(() => {
        if (notesRef.current) {
            notesRef.current.scrollTop = notesRef.current.scrollHeight;
        }
    }, [notes.length]);

    return (
        <div
            className="relative w-full h-full overflow-auto"
            ref={notesRef}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
        >
            {notes.length > 0 &&
                notes.map((note, idx) => {
                    const { id, text, color, position } = note;

                    return (
                        <Note
                            key={id}
                            noteId={id}
                            value={text}
                            bgColor={color}
                            style={{ left: position.x, top: position.y, zIndex: idx + 1 }}
                            onRemove={removeNote}
                            onChange={(e) => onUpdate(id, e.target.value)}
                            onDivMouseDown={(e) => onDivMouseDown(id, e)}
                        />
                    );
                })}

            <button
                className="fixed bottom-8 right-8 rounded-full w-12 h-12 bg-blue-600 p-2 flex items-center justify-center"
                onClick={addNote}
            >
                <img src={"/icons/add-white.svg"} alt="" width={30} height={30} />
            </button>
        </div>
    );
};

export default NotesView;
