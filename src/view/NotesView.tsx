"use client";

import Note, { HEIGHT, WIDTH } from "@/components/Note";
import { getRandomColor } from "@/utils/colorHelper";
import classNames from "classnames";
import { FC, useRef, useState } from "react";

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
    const COLUMNS = 3;
    const GAP = 8;
    const [notes, setNotes] = useState<INoteItem[]>([]);
    const [isDrag, setIsDrag] = useState<boolean>(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const getAvailablePosition = (index: number) => {
        const col = index % COLUMNS;
        const row = Math.floor(index / COLUMNS);

        return {
            x: col * (WIDTH + GAP),
            y: row * (HEIGHT + GAP),
        };
    };

    const addNote = () => {
        const occupiedPositions = new Set(notes.map((n) => `${n.position.x},${n.position.y}`));

        let index = 0;
        let position = null;

        while (true) {
            const key = getAvailablePosition(index);
            const keyString = `${key.x},${key.y}`;
            if (!occupiedPositions.has(keyString)) {
                position = key;
                break;
            }
            index++;
        }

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
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (!selectedNote || !containerRect) return;
        setIsDrag(true);
        bringNoteToFront(id);

        const offset = {
            x: e.clientX - containerRect.left - selectedNote.position.x,
            y: e.clientY - containerRect.top - selectedNote.position.y,
        };

        setNotes((prev) =>
            prev.map((note) => {
                return note.id === id ? { ...note, offset, isDragging: true } : note;
            })
        );
    };

    const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDrag) return;
        if (notes.every((note) => !note.isDragging)) {
            return;
        }
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;

        setNotes((prev) =>
            prev.map((note) => {
                if (!note.isDragging) return note;
                let x = e.clientX - rect.left - note.offset.x;
                let y = e.clientY - rect.top - note.offset.y;

                const maxX = rect.width - WIDTH;
                const maxY = rect.height - HEIGHT;

                const position = {
                    x: Math.max(0, Math.min(x, maxX)),
                    y: Math.max(0, Math.min(y, maxY)),
                };
                return { ...note, position };
            })
        );
    };

    const onMouseUp = () => {
        setIsDrag(false);
        setNotes((prev) => prev.map((note) => (note.isDragging ? { ...note, isDragging: false } : note)));
    };

    const onUpdate = (id: number, val: string) => {
        setNotes((prev) => prev.map((note) => (note.id === id ? { ...note, text: val } : note)));
    };

    return (
        <div
            className="w-full h-full flex items-center border"
            ref={containerRef}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
        >
            <div className="relative max-w-[800px] w-full h-full ">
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
            </div>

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
