import classNames from "classnames";
import { FC, MouseEventHandler, TextareaHTMLAttributes } from "react";

interface INoteProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    noteId: number;
    bgColor: string;
    onRemove: (id: number) => void;
    onDivMouseDown: MouseEventHandler<HTMLDivElement>;
}

export const WIDTH = 200;
export const HEIGHT = 200;

const Note: FC<INoteProps> = (props) => {
    const { noteId, bgColor, className, style, onRemove, onChange, onDivMouseDown, ...rest } = props;

    return (
        <div
            className={classNames(`absolute border p-2 cursor-grab`, className)}
            style={{ width: WIDTH, height: HEIGHT, backgroundColor: bgColor, ...style }}
            onMouseDown={onDivMouseDown}
        >
            <textarea
                placeholder="Enter text"
                onChange={onChange}
                onMouseDown={(e) => {
                    e.stopPropagation();
                }}
                {...rest}
            />
            <button
                className="absolute top-0.5 right-1"
                aria-label="remove note"
                onClick={(e) => {
                    e.stopPropagation();
                    onRemove(noteId);
                }}
            >
                <img src={"/icons/close.svg"} alt="" width={12} height={12} />
            </button>
        </div>
    );
};

export default Note;
