import classNames from "classnames";
import { FC, MouseEventHandler, TextareaHTMLAttributes } from "react";

interface INoteProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    noteId: number;
    bgColor: string;
    onRemove: (id: number) => void;
    onDivMouseDown: MouseEventHandler<HTMLDivElement>;
}

export const WIDTH = 300;
export const HEIGHT = 300;

const Note: FC<INoteProps> = (props) => {
    const { noteId, bgColor, className, style, onRemove, onChange, onDivMouseDown, ...rest } = props;

    return (
        <div
            className={classNames(`absolute border pt-5 px-2 pb-1 cursor-grab`, className)}
            style={{ width: WIDTH, height: HEIGHT, backgroundColor: bgColor, ...style }}
            onMouseDown={onDivMouseDown}
        >
            <textarea
                className="w-full h-full resize-none"
                placeholder="Enter text..."
                onChange={onChange}
                onMouseDown={(e) => {
                    e.stopPropagation();
                }}
                {...rest}
            />
            <button
                className="absolute top-0.5 right-0.5"
                aria-label="remove note"
                onClick={(e) => {
                    e.stopPropagation();
                    onRemove(noteId);
                }}
            >
                <img src={"/icons/close.svg"} alt="" width={20} height={20} />
            </button>
        </div>
    );
};

export default Note;
