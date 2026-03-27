import express from "express";
import cors from 'cors';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'clave-secreta-slasher',
    resave: false,
    saveUninitialized: true
}));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 3000;

app.get("/api/saludo", (req, res) => {
    res.json({ mensaje: "Hola desde el servidor Node.js!" });
});

app.post("/api/contacto", (req, res) => {
    const { nombre, email, mensaje } = req.body;
    console.log("Nuevo mensaje:", nombre, email, mensaje);
    res.json({ status: "ok", recibido: true });
});

app.post('/comentar', (req, res) => {
    const { mensaje } = req.body;

    if (!req.session.comentarios) {
        req.session.comentarios = [];
    }

    if (mensaje) {
        req.session.comentarios.push(mensaje);
    }

    res.json(req.session.comentarios);
});

app.get('/comentarios', (req, res) => {
    res.json(req.session.comentarios || []);
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
