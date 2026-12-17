import type { VoteType } from "@/types/votes"
import clsx from "clsx";
import styles from './VoteOptions.module.css';

export type VoteOptionsProps = {
    onVote: (type: VoteType) => void;
    onReset: () => void;
    canReset: boolean;
}

export function VoteOptions({ onVote, onReset, canReset }: VoteOptionsProps) {

    return (
        <div className={styles.container}>
            <button type="button" onClick={() => onVote('good')} className={clsx(styles.button, styles.good)}>
                Good
            </button>
            <button type="button" onClick={() => onVote('neutral')}  className={clsx(styles.button, styles.neutral)}>
                Neutral
            </button>
            <button type="button" onClick={() => onVote('bad')}  className={clsx(styles.button, styles.bad)}>
                Bad
            </button>
            {canReset && (
                <button type="button" onClick={onReset}  className={clsx(styles.button, styles.reset)}>
                    Reset
                </button>
            )}
        </div>

    )
}