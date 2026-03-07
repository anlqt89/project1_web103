import { pool } from '../config/database.js'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const getGifts = async (req, res) => {
    try {
        const q = `SELECT * FROM gifts ORDER BY id ASC`
        const results = await pool.query(q)
        
        res.status(200).json(results.rows)
    } catch (error) {
        res.status(409).json( { error: error.message } )
    }
} 

const getGiftById = (_req, res) => {
    res.status(200).sendFile(path.resolve(__dirname, "../../client/public/gift.html"))
}
export default { getGifts, getGiftById };