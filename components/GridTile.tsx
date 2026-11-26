import { Box, Popover, PopoverBody, PopoverContent, PopoverTrigger, useColorMode } from '@chakra-ui/react'
import { GiBrickWall } from 'react-icons/gi'
import { Dispatch, SetStateAction, useEffect, useReducer } from 'react'
import { Tile, TileState } from '../pathfinder/Tile'
import { getIconFromState } from '../constants/icons'
import { WALL_COST } from '../pathfinder/main'

interface GridTileProps {
    tile: Tile
    src: Tile
    setSrc: Dispatch<SetStateAction<Tile>>
    isEditingSrc: boolean
    dest: Tile
    setDest: Dispatch<SetStateAction<Tile>>
    isEditingDest: boolean
    bombs: Tile[]
    setBombs: Dispatch<SetStateAction<Tile[]>>
    isAddingBomb: boolean
    isAddingWalls: boolean
    isErasing: boolean
    matrix: Tile[][]
    setIsEditingSrc: Dispatch<SetStateAction<boolean>>
    setIsEditingDest: Dispatch<SetStateAction<boolean>>
    setIsAddingBomb: Dispatch<SetStateAction<boolean>>
    setIsAddingWall: Dispatch<SetStateAction<boolean>>
    setIsErasing: Dispatch<SetStateAction<boolean>>
    edgeCost: number
    isMousePressed: boolean
    setIsMousePressed: Dispatch<SetStateAction<boolean>>
}

export const GridTile: React.FC<GridTileProps> = ({
    tile, src, setSrc, isEditingSrc,
    dest, setDest, isEditingDest, bombs, setBombs, isAddingBomb, isAddingWalls,
    matrix, setIsEditingSrc, setIsEditingDest, setIsAddingBomb, setIsAddingWall, edgeCost, isMousePressed, setIsMousePressed, isErasing, setIsErasing
}) => {
    // A tile's fields live on the shared matrix, not in React state, so re-render after changing them.
    const [, rerender] = useReducer((count: number) => count + 1, 0)

    const handleMouseDown = () => {
        setIsMousePressed(true)
        if (tile.tileState === TileState.SRC) {
            setIsEditingSrc(true)
            setIsEditingDest(false)
            setIsAddingBomb(false)
            setIsAddingWall(false)
            setIsErasing(false)
        }
        if (tile.tileState === TileState.DEST) {
            setIsEditingDest(true)
            setIsEditingSrc(false)
            setIsAddingBomb(false)
            setIsAddingWall(false)
            setIsErasing(false)
        }
        if (isErasing) {
            if (tile.tileState === TileState.SRC || tile.tileState === TileState.DEST) return
            tile.setIsWall(false)
            tile.setTileState(TileState.UNVISITED)
            return
        }
        if (isAddingWalls) {
            if (tile.tileState === TileState.SRC || tile.tileState === TileState.DEST) return
            tile.setIsWall(true)
            rerender()
        }
        if (isAddingBomb) {
            if (tile.tileState === TileState.SRC || tile.tileState === TileState.DEST) return
            tile.setTileState(TileState.BOMB)
            tile.dist = edgeCost
            setBombs([...bombs, tile])
            tile.setIsWall(false)
        }
        if (isEditingSrc) {
            if (tile.tileState === TileState.DEST) return
            matrix[src.row][src.col].setTileState(TileState.UNVISITED)
            tile.setTileState(TileState.SRC)
            setSrc(tile)
            setIsEditingSrc(false)
        }
        if (isEditingDest) {
            if (tile.tileState === TileState.SRC) return
            matrix[dest.row][dest.col].setTileState(TileState.UNVISITED)
            tile.setTileState(TileState.DEST)
            setDest(tile)
            setIsEditingDest(false)
        }
    }

    const handleMouseEnter = () => {
        if (!isMousePressed) return
        if (isEditingSrc) {
            matrix[src.row][src.col].setTileState(TileState.UNVISITED)
            setSrc(tile)
        }
        if (isEditingDest) {
            matrix[dest.row][dest.col].setTileState(TileState.UNVISITED)
            setDest(tile)
        }
        if (isErasing) {
            if (tile.tileState === TileState.SRC || tile.tileState === TileState.DEST) return
            tile.setIsWall(false)
            tile.setTileState(TileState.UNVISITED)
            return
        }
        if (isAddingWalls) {
            if (tile.tileState === TileState.SRC || tile.tileState === TileState.DEST) return
            tile.setIsWall(true)
            rerender()
        }
        else if (isAddingBomb) {
            if (tile.tileState === TileState.SRC || tile.tileState === TileState.DEST) return
            tile.setTileState(TileState.BOMB)
            tile.dist = edgeCost
            setBombs([...bombs, tile])
            tile.setIsWall(false)
        }
        rerender()
    }

    const handleMouseUp = () => {
        if (isEditingSrc) {
            setSrc(tile)
        }
        if (isEditingDest) {
            setDest(tile)
        }
        setIsMousePressed(false)
        setIsEditingSrc(false)
        setIsEditingDest(false)
        setIsAddingBomb(false)
        setIsAddingWall(false)
    }

    return (
        <Box
            onMouseEnter={handleMouseEnter}
            onMouseUp={handleMouseUp}
            onMouseDown={handleMouseDown}
            width={7}
            height={7}>
            <Box id={`node-${tile.row}-${tile.col}`}
                className={`flex justify-center items-center cursor-pointer node ${tile.isWall ? ' node-wall' : ''}`}>
                {getIconFromState(tile.tileState, isEditingSrc, isEditingDest)}</Box>
        </Box>
    )
}