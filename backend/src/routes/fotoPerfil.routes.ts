import { Router } from "express";
import multer from "multer";
import {verificarAuth} from "../middlewares/auth";
import {fotoDePerfilController} from "../controller/fotoPerfil.controller";

const router = Router();

// TIPOS DE IMAGENS PERMITIDAS
const tiposPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

// Configuração de armazenamento
const storage = multer.diskStorage({

    destination: function(req, file, cb) {
        cb(null, "./uploads")
    },

    filename: function(req, file, cb) {

        const extensao = file.mimetype.split("/")[1];

        cb(null, `${Date.now()}.${extensao}`);
    }
});

// CONFIGURAÇÕES DO MULTER

const upload = multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024 // Limite de 5 MB
    },

    fileFilter: function (req, file, cb) {

        if (tiposPermitidos.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Apenas imagens JPEG, PNG ou WebP são permitidas."));
        };
    }
});



router.post("/fotoDePerfil", verificarAuth, upload.single("imagemDePerfil"),fotoDePerfilController);

export default router;