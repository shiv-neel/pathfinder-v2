import { Tile, TileState } from './Tile'

export const ROWS = 24
export var COLS = 42
 
export const EMPTY_COST = 5
export const WALL_COST = Infinity
export const DEST_COST = 20

export const INITIAL_MATRIX_STATE: Tile[][] = []

for (let j = 0; j < ROWS; j++) {
    const row: Tile[] = []
    for (let i = 0; i < COLS; i++) {
            row.push(new Tile(TileState.UNVISITED, j, i, EMPTY_COST))
    }
    INITIAL_MATRIX_STATE.push(row)
}

export const getNeighbors = (row: number, col: number, matrix: Tile[][]): Tile[] => {
  const neighbors = []
  if (isValidCell(row - 1, col))
      neighbors.push(new Tile(TileState.UNVISITED, row - 1, col, matrix[row - 1][col].dist)) // Up
  if (isValidCell(row + 1, col))
      neighbors.push(new Tile(TileState.UNVISITED, row + 1, col, matrix[row + 1][col].dist))
  if (isValidCell(row, col - 1))
      neighbors.push(new Tile(TileState.UNVISITED, row, col - 1, matrix[row][col - 1].dist))
  if (isValidCell(row, col + 1))
      neighbors.push(new Tile(TileState.UNVISITED, row, col + 1, matrix[row][col + 1].dist))
  return neighbors
}

const isValidCell = (row: number, col: number): boolean => row >= 0 && row < ROWS && col >= 0 && col < COLS

export const isVisited = (visitedSet: Tile[], t: Tile): boolean => {
    return !!visitedSet.find(tile => tile.row === t.row && tile.col === t.col)
}

export const getNodeFromIndex = (index: number): Tile => {
    const row = Math.floor(index / COLS)
    const col = index % COLS
    return new Tile(TileState.UNVISITED, row, col)
}

export const getIndexFromNode = (tile: Tile): number => tile.row * COLS + tile.col

// Removes the tile with the lowest score. When two tiles have equal scores, the one with the lower tieBreaker value wins.
export const dequeue = (queue: Tile[], distances: number[][], tieBreaker?: number[][]): Tile => {
    queue.sort((a, b) =>
        distances[a.row][a.col] - distances[b.row][b.col] ||
        (tieBreaker ? tieBreaker[a.row][a.col] - tieBreaker[b.row][b.col] : 0))
    return queue.shift()!
}

export const manhattanDistance = (row: number, col: number, targetRow: number, targetCol: number): number =>
    Math.abs(row - targetRow) + Math.abs(col - targetCol)

// The cheapest cost of stepping onto any tile that is not a wall.
export const getMinStepCost = (matrix: Tile[][]): number => {
    let min = Infinity
    for (const row of matrix)
        for (const tile of row)
            if (!tile.isWall) min = Math.min(min, tile.dist)
    return Number.isFinite(min) ? min : 0
}

export const speedNormalizer = [50, 25, 10, 5, 1]