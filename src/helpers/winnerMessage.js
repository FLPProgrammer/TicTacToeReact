import { calculateWinner } from './calculateWinner';

export function winnerMessage(squares, XIsNext) {
    const winner = calculateWinner(squares);

    let status;

    if(winner) {
        status = 'Winner: ' + winner;
    } else {
        status = 'Next player: ' + (XIsNext ? 'X' : 'O');
    }
    return status;
}