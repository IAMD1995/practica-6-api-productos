const express = require('express')
const app = express()

app.use(express.json())

const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// GET - Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos)
})

// GET - Obtener un producto por id
app.get('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const producto = productos.find(p => p.id === id)

    if (!producto) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.json(producto)
})


// ============================================================
// PRÁCTICA 6: Completa los siguientes métodos de la API
// ============================================================

// POST - Crear un nuevo producto
app.post('/productos', (req, res) => {
    // Datos que llegan en el cuerpo de la petición (JSON)
    const { nombre, descripcion, precio } = req.body

    // Si falta alguno de los tres campos, se responde 400 (petición incorrecta)
    if (!nombre || !descripcion || precio === undefined || precio === '') {
        return res.status(400).json({
            mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
        })
    }

    // Se convierte el precio a número (puede llegar como texto)
    const precioNumero = parseFloat(precio)

    // Reto opcional: el precio debe ser un número mayor que cero
    if (isNaN(precioNumero) || precioNumero <= 0) {
        return res.status(400).json({
            mensaje: 'El precio debe ser un número mayor que cero'
        })
    }

    // Id nuevo que no se repite: el id más alto que existe + 1.
    // (No se usa productos.length + 1 porque, si se borra un producto del
    // medio, ese id podría repetirse.)
    const nuevoId = productos.length > 0
        ? Math.max(...productos.map(p => p.id)) + 1
        : 1

    const nuevoProducto = {
        id: nuevoId,
        nombre,
        descripcion,
        precio: precioNumero
    }

    // Se agrega al arreglo y se responde 201 (creado) con el producto
    productos.push(nuevoProducto)
    res.status(201).json(nuevoProducto)
})


// PUT - Actualizar un producto existente
app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)

    // findIndex devuelve la posición del producto, o -1 si no existe
    const indice = productos.findIndex(p => p.id === id)

    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    const { nombre, descripcion, precio } = req.body

    // Si falta alguno de los tres campos, se responde 400
    if (!nombre || !descripcion || precio === undefined || precio === '') {
        return res.status(400).json({
            mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
        })
    }

    const precioNumero = parseFloat(precio)

    // Reto opcional: el precio debe ser un número mayor que cero
    if (isNaN(precioNumero) || precioNumero <= 0) {
        return res.status(400).json({
            mensaje: 'El precio debe ser un número mayor que cero'
        })
    }

    // Se reemplazan los datos, pero se conserva el mismo id
    productos[indice] = {
        id: id,
        nombre,
        descripcion,
        precio: precioNumero
    }

    // Se responde 200 con el producto actualizado
    res.status(200).json(productos[indice])
})


// DELETE - Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)

    // findIndex devuelve la posición del producto, o -1 si no existe
    const indice = productos.findIndex(p => p.id === id)

    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    // splice elimina 1 elemento desde esa posición y lo devuelve en un arreglo
    const productoEliminado = productos.splice(indice, 1)[0]

    // Se responde con un mensaje de confirmación y los datos del producto eliminado
    res.json({
        mensaje: 'Producto eliminado',
        producto: productoEliminado
    })
})


app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})
