const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'usuarios_bd'
})

conexion.connect((error) => {
    if(error) {
        console.log('Error al conectar:', error)
        return
    }
    console.log('Conectado a MySQL')
})

// GET - obtener todas las tareas
app.get('/tareas', (req, res) => {
    conexion.query('SELECT * FROM tareas', (error, resultados) => {
        if(error) return res.status(500).json({ error })
        res.json(resultados)
    })
})

// POST - crear tarea
app.post('/tareas', (req, res) => {
    const { titulo } = req.body
    conexion.query(
        'INSERT INTO tareas (titulo, completada) VALUES (?, 0)',
        [titulo],
        (error, resultado) => {
            if(error) return res.status(500).json({ error })
            res.json({ id: resultado.insertId, titulo, completada: 0 })
        }
    )
})

// DELETE - eliminar tarea
app.delete('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id)
    conexion.query('DELETE FROM tareas WHERE id = ?', [id], (error) => {
        if(error) return res.status(500).json({ error })
        res.json({ mensaje: 'Tarea eliminada' })
    })
})

app.listen(4000, () => {
    console.log('Servidor corriendo en http://localhost:4000')
})